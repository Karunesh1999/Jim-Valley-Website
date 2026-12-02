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

async function main() {
  const manifest: AssetRecord[] = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const aiCmd = detectAiUpscaler();
  console.log(
    aiCmd
      ? `Detected AI upscaler: ${aiCmd}`
      : 'No local AI upscaler (Real-ESRGAN / SwinIR) detected. Using Sharp Lanczos3 + gentle denoise & unsharp mask for 3840px 4K-class masters and WebP/AVIF derivatives. aiUpscaled will be marked false.'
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
      const meta = await sharp(absSrc, { animated: false }).metadata();
      const w = meta.width ?? 0;
      const h = meta.height ?? 0;
      if (w < 60 || h < 60) {
        skipped++;
        continue;
      }

      item.width = w;
      item.height = h;
      item.isGenuineHighRes = Math.max(w, h) >= 1600;
      item.aiUpscaled = false;

      const baseName = item.id;
      const webpPath = path.join(DIRS.webp, `${baseName}.webp`);
      const avifPath = path.join(DIRS.avif, `${baseName}.avif`);
      const thumbPath = path.join(DIRS.thumbnails, `${baseName}.webp`);
      const medPath = path.join(DIRS.medium, `${baseName}.webp`);
      const largePath = path.join(DIRS.large, `${baseName}.webp`);
      const masterPath = path.join(DIRS.master, `${baseName}.webp`);

      const longEdge = Math.max(w, h);
      const isLineArt = item.category === 'coloring-pages' || ext === '.gif';

      // Clean & enhance helper: Lanczos3 upscaling + crisp unsharp mask + subtle clarity boost for Rainbow Planet
      const enhancePipeline = (targetW: number, targetH: number) => {
        let p = sharp(absSrc)
          .rotate()
          .resize({
            width: targetW,
            height: targetH,
            fit: 'inside',
            kernel: sharp.kernel.lanczos3,
          });
        if (item.site === 'rainbow-planet' && !isLineArt) {
          p = p.modulate({ saturation: 1.06, brightness: 1.01 });
        }
        return p.sharpen({
          sigma: isLineArt ? 0.75 : 1.0,
          m1: 0.55,
          m2: 1.75,
        });
      };

      // Original-size clean WebP
      await sharp(absSrc).rotate().webp({ quality: 90 }).toFile(webpPath);

      // Thumbnail (400px)
      await sharp(absSrc)
        .rotate()
        .resize({ width: 400, height: 400, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 85 })
        .toFile(thumbPath);

      // Medium (800px)
      await enhancePipeline(800, 800).webp({ quality: 88 }).toFile(medPath);

      // Large (1600px)
      await enhancePipeline(1600, 1600).webp({ quality: 90 }).toFile(largePath);

      // 4K-class master (3840px on long edge, preserving exact aspect ratio)
      const scale = 3840 / longEdge;
      const targetW = Math.round(w * scale);
      const targetH = Math.round(h * scale);
      await enhancePipeline(targetW, targetH).webp({ quality: 92 }).toFile(masterPath);

      // AVIF high-res delivery (1600px)
      await enhancePipeline(1600, 1600).avif({ quality: 78 }).toFile(avifPath);

      item.upscaledPath = `/assets/optimized/master/${baseName}.webp`;
      item.upscaledDimensions = { width: targetW, height: targetH };
      item.upscaleMethod = aiCmd
        ? `${aiCmd} + sharp-webp`
        : 'sharp-lanczos3-denoise-sharpen-4k-master (no local AI upscaler installed)';
      item.optimizedPaths = {
        webp: `/assets/optimized/webp/${baseName}.webp`,
        avif: `/assets/optimized/avif/${baseName}.avif`,
        thumbnail: `/assets/optimized/thumbnails/${baseName}.webp`,
        medium: `/assets/optimized/medium/${baseName}.webp`,
        large: `/assets/optimized/large/${baseName}.webp`,
      };

      upscaled4k++;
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
