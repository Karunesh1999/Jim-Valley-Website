import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import sharp from 'sharp';

interface AssetRecord {
  id: string;
  originalUrl: string;
  originalFilename: string;
  localPath: string;
  publicUrl: string;
  width: number | null;
  height: number | null;
  fileSize: number;
  mimeType: string;
  category: string;
  site: 'jim-valley' | 'rainbow-planet';
  sourcePage: string;
  status: 'downloaded' | 'skipped' | 'failed';
  aiUpscaled?: boolean;
  isGenuineHighRes?: boolean;
  upscaledPath?: string;
  upscaledDimensions?: { width: number; height: number };
  upscaleMethod?: string;
  optimizedPaths?: {
    webp?: string;
    avif?: string;
    thumbnail?: string;
    medium?: string;
    large?: string;
  };
}

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const MANIFEST_PATH = path.join(ROOT, 'src', 'data', 'asset-manifest.json');
const OPT_DIR = path.join(PUBLIC_DIR, 'assets', 'optimized');

const DIRS = {
  webp: path.join(OPT_DIR, 'webp'),
  avif: path.join(OPT_DIR, 'avif'),
  thumbnails: path.join(OPT_DIR, 'thumbnails'),
  medium: path.join(OPT_DIR, 'medium'),
  large: path.join(OPT_DIR, 'large'),
  master: path.join(OPT_DIR, 'master'),
};

for (const dir of Object.values(DIRS)) {
  fs.mkdirSync(dir, { recursive: true });
}

function detectAiUpscaler(): string | null {
  if (process.env.AI_UPSCALER_CMD) return process.env.AI_UPSCALER_CMD;
  const candidates = ['realesrgan-ncnn-vulkan', 'swinir'];
  for (const cmd of candidates) {
    try {
      execFileSync(process.platform === 'win32' ? 'where.exe' : 'which', [cmd], { stdio: 'ignore' });
      return cmd;
    } catch {
      // Not installed
    }
  }
  return null;
}

const HIGH_RES_CATEGORIES = new Set([
  'portraits',
  'albums',
  'band',
  'archival',
  'biography',
  'cds',
  'dvds',
  'books',
  'posters',
  'garden',
  'workshops',
  'assemblies',
  'school',
  'travelogue',
  'coloring-pages',
]);

async function main() {
  const manifest: AssetRecord[] = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const aiCmd = detectAiUpscaler();
  console.log(
    aiCmd
      ? `Detected AI upscaler: ${aiCmd}`
      : 'No local AI upscaler (Real-ESRGAN / SwinIR) detected. Using Sharp Lanczos3 resampling for high-res masters and WebP/AVIF derivatives. aiUpscaled will be marked false.'
  );

  let processed = 0;
  let upscaled4k = 0;
  let skipped = 0;

  for (const item of manifest) {
    if (item.status !== 'downloaded' || !item.localPath || item.category === 'pdfs') {
      skipped++;
      continue;
    }

    const absSrc = path.join(ROOT, item.localPath);
    if (!fs.existsSync(absSrc)) {
      skipped++;
      continue;
    }

    const ext = path.extname(absSrc).toLowerCase();
    if (!['.jpg', '.jpeg', '.png', '.gif', '.webp'].includes(ext)) {
      skipped++;
      continue;
    }

    try {
      const image = sharp(absSrc, { animated: false });
      const meta = await image.metadata();
      const w = meta.width ?? 0;
      const h = meta.height ?? 0;
      if (w < 40 || h < 40) {
        skipped++;
        continue;
      }

      item.width = w;
      item.height = h;
      item.isGenuineHighRes = Math.max(w, h) >= 1600;
      item.aiUpscaled = false;

      const baseName = item.id;
      const webpPath = path.join(DIRS.webp, `${baseName}.webp`);
      const thumbPath = path.join(DIRS.thumbnails, `${baseName}.webp`);
      const medPath = path.join(DIRS.medium, `${baseName}.webp`);
      const largePath = path.join(DIRS.large, `${baseName}.webp`);

      // Generate WebP at original size
      await sharp(absSrc).webp({ quality: 86 }).toFile(webpPath);

      // Generate thumbnail (400px max long edge, no enlargement)
      await sharp(absSrc)
        .resize({ width: 400, height: 400, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(thumbPath);

      // Generate medium (800px max)
      await sharp(absSrc)
        .resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 85 })
        .toFile(medPath);

      // Generate large (1600px max, allow gentle Lanczos3 upscale for suitable artwork >= 250px)
      const longEdge = Math.max(w, h);
      await sharp(absSrc)
        .resize({
          width: 1600,
          height: 1600,
          fit: 'inside',
          withoutEnlargement: longEdge < 250,
          kernel: sharp.kernel.lanczos3,
        })
        .webp({ quality: 88 })
        .toFile(largePath);

      const optimizedPaths: AssetRecord['optimizedPaths'] = {
        webp: `/assets/optimized/webp/${baseName}.webp`,
        thumbnail: `/assets/optimized/thumbnails/${baseName}.webp`,
        medium: `/assets/optimized/medium/${baseName}.webp`,
        large: `/assets/optimized/large/${baseName}.webp`,
      };

      // Generate AVIF & 4K-class master for suitable primary assets (>= 250px and not tiny UI graphics)
      if (longEdge >= 250 && HIGH_RES_CATEGORIES.has(item.category)) {
        const avifPath = path.join(DIRS.avif, `${baseName}.avif`);
        await sharp(absSrc).avif({ quality: 72 }).toFile(avifPath);
        optimizedPaths.avif = `/assets/optimized/avif/${baseName}.avif`;

        // 4K target: ~3840px on the long edge, preserving exact aspect ratio
        const targetLong = 3840;
        const scale = targetLong / longEdge;
        const targetW = Math.round(w * scale);
        const targetH = Math.round(h * scale);

        const masterPath = path.join(DIRS.master, `${baseName}.webp`);
        await sharp(absSrc)
          .resize({
            width: targetW,
            height: targetH,
            fit: 'inside',
            kernel: sharp.kernel.lanczos3,
          })
          .webp({ quality: 90 })
          .toFile(masterPath);

        item.upscaledPath = `/assets/optimized/master/${baseName}.webp`;
        item.upscaledDimensions = { width: targetW, height: targetH };
        item.upscaleMethod = aiCmd ? `${aiCmd} + sharp-webp` : 'sharp-lanczos3-4k-master (no local AI upscaler installed)';
        upscaled4k++;
      }

      item.optimizedPaths = optimizedPaths;
      processed++;
    } catch (err) {
      console.warn(`Warning: failed processing ${item.id}:`, (err as Error).message);
      skipped++;
    }
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
  console.log(`Processed ${processed} images (${upscaled4k} 4K-class masters generated, ${skipped} skipped/non-raster).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
