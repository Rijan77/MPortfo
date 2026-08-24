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

// render(url) returns one string: React 19 natively hoists any <title>/<meta>/<link>
// found anywhere in the tree (however deep inside <App>) into the sibling <head />
// entry-server.tsx renders alongside it — so the output is "<head>...</head>" followed
// by the rest of the page markup. Split on that boundary instead of relying on
// react-helmet-async's context API, which is a no-op under React 19.
const HEAD_RE = /^<head(?:\s[^>]*)?>([\s\S]*?)<\/head>/;

for (const url of routes) {
  const rendered = render(url);
  const headMatch = rendered.match(HEAD_RE);
  const headTags = headMatch ? headMatch[1] : '';
  const bodyHtml = headMatch ? rendered.slice(headMatch[0].length) : rendered;

  const page = template
    .replace(/<title>.*?<\/title>\s*/s, '')
    .replace(/<meta name="description"[^>]*>\s*/, '')
    .replace('</head>', `    ${headTags}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);

  const outPath =
    url === '/' ? path.join(distDir, 'index.html') : path.join(distDir, url.replace(/^\//, ''), 'index.html');

  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, page, 'utf-8');
  console.log(`  prerendered ${url} -> ${path.relative(rootDir, outPath)}`);
}

await fs.rm(serverDir, { recursive: true, force: true });
