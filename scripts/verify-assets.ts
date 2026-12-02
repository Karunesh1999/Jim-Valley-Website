import fs from 'fs';
import path from 'path';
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
  upscaledPath?: string;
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

async function main() {
  const manifest: AssetRecord[] = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  let ok = 0;
  let broken = 0;
  const seenHashes = new Set<string>();
  let duplicates = 0;

  for (const item of manifest) {
    if (item.status !== 'downloaded') continue;
    const abs = path.join(ROOT, item.localPath);
    if (!fs.existsSync(abs)) {
      console.error(`MISSING: ${item.localPath}`);
      broken++;
      continue;
    }
    const stat = fs.statSync(abs);
    if (stat.size === 0) {
      console.error(`EMPTY: ${item.localPath}`);
      broken++;
      continue;
    }
    const key = `${item.originalFilename}:${stat.size}`;
    if (seenHashes.has(key)) duplicates++;
    seenHashes.add(key);

    if (item.category !== 'pdfs') {
      try {
        await sharp(abs).metadata();
      } catch {
        console.error(`CORRUPT IMAGE: ${item.localPath}`);
        broken++;
        continue;
      }
    }
    ok++;
  }

  console.log(`Verification complete: ${ok} verified OK, ${broken} broken/missing, ${duplicates} filename+size duplicates.`);
  if (broken > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
