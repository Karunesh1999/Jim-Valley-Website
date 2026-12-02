import fs from 'fs';
import path from 'path';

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
  upscaledPath?: string;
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
const MANIFEST_PATH = path.join(ROOT, 'src', 'data', 'asset-manifest.json');
const OUT_PATH = path.join(ROOT, 'src', 'data', 'images.ts');

function main() {
  const manifest: AssetRecord[] = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const downloaded = manifest.filter((m) => m.status === 'downloaded');

  const byFilename: Record<string, {
    id: string;
    original: string;
    webp?: string;
    avif?: string;
    thumbnail?: string;
    medium?: string;
    large?: string;
    master?: string;
    width: number | null;
    height: number | null;
    category: string;
    site: string;
  }> = {};

  for (const item of downloaded) {
    const key = item.originalFilename.toLowerCase();
    if (!byFilename[key]) {
      byFilename[key] = {
        id: item.id,
        original: item.publicUrl,
        webp: item.optimizedPaths?.webp,
        avif: item.optimizedPaths?.avif,
        thumbnail: item.optimizedPaths?.thumbnail,
        medium: item.optimizedPaths?.medium,
        large: item.optimizedPaths?.large,
        master: item.upscaledPath,
        width: item.width,
        height: item.height,
        category: item.category,
        site: item.site,
      };
    }
  }

  const content = `// Auto-generated from src/data/asset-manifest.json by scripts/generate-image-manifest.ts
// Preserves original downloaded assets alongside WebP, AVIF, responsive sizes, and 4K-class masters.

export interface ImageAssetEntry {
  id: string;
  original: string;
  webp?: string;
  avif?: string;
  thumbnail?: string;
  medium?: string;
  large?: string;
  master?: string;
  width: number | null;
  height: number | null;
  category: string;
  site: string;
}

export const IMAGE_REGISTRY: Record<string, ImageAssetEntry> = ${JSON.stringify(byFilename, null, 2)};

function normalizeAssetKey(key: string): string {
  return decodeURIComponent(key)
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function getImageAsset(filenameOrKey: string): ImageAssetEntry | undefined {
  const lower = filenameOrKey.toLowerCase();
  if (IMAGE_REGISTRY[lower]) return IMAGE_REGISTRY[lower];
  const norm = normalizeAssetKey(filenameOrKey);
  const foundKey = Object.keys(IMAGE_REGISTRY).find((k) => {
    const kNorm = normalizeAssetKey(k);
    return (
      k.includes(lower) ||
      kNorm === norm ||
      kNorm.includes(norm) ||
      IMAGE_REGISTRY[k].id.toLowerCase() === lower
    );
  });
  return foundKey ? IMAGE_REGISTRY[foundKey] : undefined;
}

export function getImagesByCategory(site: 'jim-valley' | 'rainbow-planet', category: string): ImageAssetEntry[] {
  return Object.values(IMAGE_REGISTRY).filter(
    (entry) => entry.site === site && entry.category === category
  );
}
`;

  fs.writeFileSync(OUT_PATH, content, 'utf8');
  console.log(`Generated src/data/images.ts with ${Object.keys(byFilename).length} unique asset entries.`);
}

main();
