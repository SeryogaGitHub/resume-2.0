import fs from 'node:fs/promises';
import path from 'node:path';

const DIST = path.resolve('dist');
const BASE_URL = 'https://seryogagithub.github.io/resume-2.0/';

async function getFiles(dir) {
  const entries = await fs.readdir(dir, {
    withFileTypes: true
  });

  const files = await Promise.all(
      entries.map(entry => {
        const file = path.join(dir, entry.name);

        return entry.isDirectory() ? getFiles(file) : file;
      })
  );

  return files.flat();
}

function escapeXml(value) {
  return value
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&apos;');
}

const files = await getFiles(DIST);
const urls = new Set();

for (const file of files) {
  if (!file.endsWith('.html')) continue;

  const route = path.relative(DIST, file)
      .replaceAll('\\', '/')
      .replace(/(^|\/)index\.html$/, '')
      .replace(/\.html$/, '');

  // Виключаємо 404 та незавершений блог.
  if (route === '404' || /(^|\/)blog(\/|$)/.test(route)) {
    continue;
  }

  const html = await fs.readFile(file, 'utf8');

  const canonical = html
      .match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/i)?.[0]
      ?.match(/\bhref=["']([^"']+)["']/i)?.[1];

  if (!canonical) {
    throw new Error(`Відсутній canonical: ${file}`);
  }

  if (!canonical.startsWith(BASE_URL)) {
    throw new Error(`Некоректний canonical: ${canonical}`);
  }

  const robots = html
      .match(/<meta\b[^>]*\bname=["']robots["'][^>]*>/i)?.[0]
      ?.match(/\bcontent=["']([^"']+)["']/i)?.[1];

  if (/\b(noindex|none)\b/i.test(robots ?? '')) {
    continue;
  }

  urls.add(canonical);
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...urls].sort().map(url => `  <url>
    <loc>${escapeXml(url)}</loc>
  </url>`).join('\n')}
</urlset>
`;

await fs.writeFile(
    path.join(DIST, 'sitemap.xml'),
    xml,
    'utf8'
);

console.log(`✅ Sitemap generated: ${urls.size} URLs`);