// Runs after `vite build --ssr src/entry-server.tsx --outDir dist/server` and before
// scripts/prerender.mjs deletes that bundle. Writes dist/sitemap.xml using the same
// route list and production-hashed asset URLs the client build produced.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const serverEntry = path.join(distDir, 'server', 'entry-server.js');

const { sitemapEntries, SITE_URL } = await import(pathToFileURL(serverEntry).href);

if (SITE_URL.includes('REPLACE_WITH_YOUR_DOMAIN')) {
  console.warn('  ⚠ SITE_URL in src/data/site.ts is still a placeholder — sitemap.xml URLs will be wrong until it is set.');
}

const escapeXml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const urlEntries = sitemapEntries
  .map(({ path: routePath, images }) => {
    const loc = `${SITE_URL}${routePath}`;
    const imageTags = images
      .map((img) => `    <image:image>\n      <image:loc>${escapeXml(SITE_URL + img)}</image:loc>\n    </image:image>`)
      .join('\n');
    return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n${imageTags}\n  </url>`;
  })
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlEntries}
</urlset>
`;

await fs.writeFile(path.join(distDir, 'sitemap.xml'), xml, 'utf-8');
console.log(`  generated dist/sitemap.xml (${sitemapEntries.length} routes)`);
