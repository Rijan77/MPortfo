// Runs after `vite build` + `vite build --ssr src/entry-server.tsx --outDir dist/server`.
// Renders every route to static HTML using the SSR bundle, writes it into dist/ next
// to the client build, then deletes the temporary server bundle.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const serverDir = path.join(distDir, 'server');
const serverEntry = path.join(serverDir, 'entry-server.js');

const template = await fs.readFile(path.join(distDir, 'index.html'), 'utf-8');
const { render, routes } = await import(pathToFileURL(serverEntry).href);

for (const url of routes) {
  const { html, helmet } = render(url);

  const headTags = [helmet.title, helmet.meta, helmet.link, helmet.script]
    .map((tag) => tag.toString())
    .filter(Boolean)
    .join('\n    ');

  const page = template
    .replace(/<title>.*?<\/title>\s*/s, '')
    .replace(/<meta name="description"[^>]*>\s*/, '')
    .replace('</head>', `    ${headTags}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

  const outPath =
    url === '/' ? path.join(distDir, 'index.html') : path.join(distDir, url.replace(/^\//, ''), 'index.html');

  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, page, 'utf-8');
  console.log(`  prerendered ${url} -> ${path.relative(rootDir, outPath)}`);
}

await fs.rm(serverDir, { recursive: true, force: true });
