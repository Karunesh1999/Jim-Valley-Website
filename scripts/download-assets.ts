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

const EXCLUDE_PATTERNS = [
  /paypalobjects\.com/i,
  /constantcontact\.com/i,
  /pixel\.gif/i,
  /p7t_plus\.gif/i,
  /p7t_minus\.gif/i,
  /securimage/i,
  /paypal-verified\.gif/i,
];

const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg', '.avif']);
const DOC_EXTS = new Set(['.pdf']);

function sanitizeFilename(name: string): string {
  return decodeURIComponent(name)
    .replace(/[^a-zA-Z0-9._-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase();
}

function categorizeAsset(url: string, site: 'jim-valley' | 'rainbow-planet', sourcePage: string): string {
  const lower = url.toLowerCase();
  const pageLower = sourcePage.toLowerCase();

  if (lower.endsWith('.pdf')) return 'pdfs';

  if (site === 'jim-valley') {
    if (lower.includes('signature') || lower.includes('young-and-old') || lower.includes('angkorwat')) return 'portraits';
    if (lower.includes('hidden') || lower.includes('tts-') || lower.includes('sotm') || lower.includes('sutm') || lower.includes('gardenfaire') || lower.includes('rolling')) return 'albums';
    if (lower.includes('jvp') || lower.includes('project') || lower.includes('/1.jpg')) return 'band';
    if (lower.includes('viceroys') || lower.includes('goodtimes') || lower.includes('raiders') || lower.includes('harpo') || lower.includes('16magazine') || lower.includes('shoestring') || lower.includes('age15') || lower.includes('try-try') || lower.includes('highsteppin') || lower.includes('bluehouse')) return 'archival';
    if (pageLower.includes('bio')) return 'biography';
    return 'gallery';
  } else {
    if (lower.includes('coloring')) return 'coloring-pages';
    if (lower.includes('/cds/') || lower.includes('box-') || lower.includes('mcfiddle') || lower.includes('friendship-train') || lower.includes('dino') || lower.includes('rainbow') && lower.includes('cd')) return 'cds';
    if (lower.includes('dvd')) return 'dvds';
    if (lower.includes('book') || lower.includes('we-all-fit')) return 'books';
    if (lower.includes('poster')) return 'posters';
    if (lower.includes('garden') && !lower.includes('cd_garden')) return 'garden';
    if (lower.includes('workshop') || lower.includes('maui') || lower.includes('conference')) return 'workshops';
    if (lower.includes('assemblies') || lower.includes('gig') || lower.includes('kids.jpg')) return 'assemblies';
    if (lower.includes('concert') || lower.includes('maritime') || lower.includes('columbia')) return 'school';
    if (lower.includes('travel') || lower.includes('bolivia') || lower.includes('russia') || lower.includes('japan') || lower.includes('peru')) return 'travelogue';
    if (lower.includes('kid') || lower.includes('art') || lower.includes('poem') || lower.includes('poetry')) return 'art';
    if (lower.includes('teacher') || lower.includes('lesson') || lower.includes('movement') || lower.includes('lyric')) return 'teachers';
    if (lower.includes('top.jpg') || lower.includes('bottom2.jpg') || lower.includes('rainbowplanet-blue') || lower.includes('facebook-green') || lower.includes('titles/')) return 'branding';
    if (lower.includes('history') || lower.includes('age4') || lower.includes('age15') || lower.includes('viceroys') || lower.includes('goodtimes') || lower.includes('fang') || lower.includes('prr')) return 'home';
    return 'home';
  }
}

async function crawlForAssets(startUrls: string[], allowedHosts: string[], site: 'jim-valley' | 'rainbow-planet') {
  const visited = new Set<string>();
  const queue = [...startUrls];
  const found = new Map<string, string>(); // assetUrl -> sourcePage

  while (queue.length > 0 && visited.size < 160) {
    const url = queue.shift()!;
    if (visited.has(url)) continue;
    visited.add(url);

    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
        redirect: 'follow',
      });
      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('text') && !ct.includes('xml')) continue;
      const text = await res.text();

      const hrefs = [...text.matchAll(/(?:href|src)=["']([^"']+)["']/gi)].map(m => m[1]);
      const bgUrls = [...text.matchAll(/url\(["']?([^"')]+)["']?\)/gi)].map(m => m[1]);
      const srcsetUrls = [...text.matchAll(/srcset=["']([^"']+)["']/gi)]
        .flatMap(m => m[1].split(',').map(s => s.trim().split(/\s+/)[0]));

      for (const ref of [...hrefs, ...bgUrls, ...srcsetUrls]) {
        if (!ref || ref.startsWith('data:') || ref.startsWith('mailto:') || ref.startsWith('tel:') || ref.startsWith('javascript:')) continue;
        let abs: string;
        try {
          const u = new URL(ref, res.url || url);
          u.hash = '';
          abs = u.toString();
        } catch {
          continue;
        }
        if (EXCLUDE_PATTERNS.some(p => p.test(abs))) continue;

        const parsed = new URL(abs);
        const ext = path.extname(parsed.pathname).toLowerCase();

        if (IMAGE_EXTS.has(ext) || DOC_EXTS.has(ext)) {
          if (!found.has(abs)) found.set(abs, url);
        } else if (allowedHosts.includes(parsed.hostname)) {
          if (!['.css', '.js', '.ico', '.xml', '.woff', '.woff2', '.ttf'].includes(ext)) {
            if (!visited.has(abs) && !queue.includes(abs)) queue.push(abs);
          }
        }
      }
    } catch {
      // Ignore transient page fetch errors
    }
  }
  return found;
}

async function downloadWithRetry(url: string, retries = 2): Promise<Buffer | null> {
  for (let i = 0; i <= retries; i++) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
        redirect: 'follow',
      });
      if (!res.ok) continue;
      const arr = await res.arrayBuffer();
      return Buffer.from(arr);
    } catch {
      if (i === retries) return null;
      await new Promise(r => setTimeout(r, 500));
    }
  }
  return null;
}

async function main() {
  console.log('Crawling jimvalley.com and www.rainbowplanet.com for assets...');
  const jvAssets = await crawlForAssets(
    ['https://jimvalley.com/', 'https://jimvalley.com/sitemap.xml'],
    ['jimvalley.com', 'www.jimvalley.com'],
    'jim-valley'
  );
  const rpAssets = await crawlForAssets(
    ['https://www.rainbowplanet.com/', 'https://www.rainbowplanet.com/sitemap.xml'],
    ['rainbowplanet.com', 'www.rainbowplanet.com'],
    'rainbow-planet'
  );

  const allEntries: Array<{ url: string; site: 'jim-valley' | 'rainbow-planet'; sourcePage: string }> = [];
  const seenUrls = new Set<string>();

  for (const [url, sourcePage] of jvAssets.entries()) {
    if (!seenUrls.has(url)) {
      seenUrls.add(url);
      allEntries.push({ url, site: 'jim-valley', sourcePage });
    }
  }
  for (const [url, sourcePage] of rpAssets.entries()) {
    if (!seenUrls.has(url)) {
      seenUrls.add(url);
      allEntries.push({ url, site: 'rainbow-planet', sourcePage });
    }
  }

  console.log(`Discovered ${allEntries.length} unique assets (${jvAssets.size} Jim Valley, ${rpAssets.size} Rainbow Planet).`);

  const manifest: AssetRecord[] = [];
  let downloaded = 0;
  let failed = 0;

  for (let i = 0; i < allEntries.length; i++) {
    const { url, site, sourcePage } = allEntries[i];
    const parsed = new URL(url);
    const rawName = path.basename(parsed.pathname);
    const filename = sanitizeFilename(rawName) || `asset-${i}.bin`;
    const category = categorizeAsset(url, site, sourcePage);
    const ext = path.extname(filename).toLowerCase();

    const relDir = category === 'pdfs'
      ? path.join('assets', 'pdfs', site)
      : path.join('assets', site, category);
    const absDir = path.join(PUBLIC_DIR, relDir);
    fs.mkdirSync(absDir, { recursive: true });

    let destPath = path.join(absDir, filename);
    // Avoid overwriting if different URL maps to same sanitized name
    if (fs.existsSync(destPath)) {
      const stem = path.basename(filename, ext);
      destPath = path.join(absDir, `${stem}-${i}${ext}`);
    }

    const buf = await downloadWithRetry(url);
    if (!buf || buf.length === 0) {
      failed++;
      manifest.push({
        id: `${site}-${category}-${i}`,
        originalUrl: url,
        originalFilename: rawName,
        localPath: '',
        publicUrl: '',
        width: null,
        height: null,
        fileSize: 0,
        mimeType: '',
        category,
        site,
        sourcePage,
        status: 'failed',
      });
      continue;
    }

    fs.writeFileSync(destPath, buf);
    downloaded++;

    let width: number | null = null;
    let height: number | null = null;
    if (IMAGE_EXTS.has(ext) && ext !== '.svg') {
      try {
        const meta = await sharp(buf).metadata();
        width = meta.width ?? null;
        height = meta.height ?? null;
      } catch {
        // Not a valid raster image
      }
    }

    const relPublic = '/' + path.relative(PUBLIC_DIR, destPath).replace(/\\/g, '/');
    manifest.push({
      id: `${site}-${category}-${i}`,
      originalUrl: url,
      originalFilename: rawName,
      localPath: path.relative(ROOT, destPath).replace(/\\/g, '/'),
      publicUrl: relPublic,
      width,
      height,
      fileSize: buf.length,
      mimeType: ext === '.pdf' ? 'application/pdf' : `image/${ext.replace('.', '')}`,
      category,
      site,
      sourcePage,
      status: 'downloaded',
    });
  }

  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
  console.log(`Download complete: ${downloaded} downloaded, ${failed} failed. Manifest saved to src/data/asset-manifest.json`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
