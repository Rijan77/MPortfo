import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import { projects } from './data/projects';
import { SITE_URL } from './data/site';
import profileImg from './assets/profile.webp';

export const routes: string[] = [
  '/',
  '/about',
  '/projects',
  '/contact',
  ...projects.map((p) => `/projects/${p.slug}`),
];

// Consumed by scripts/generate-sitemap.mjs — reuses the same production-hashed
// asset URLs that the client build emits, so sitemap image locs stay correct.
export const sitemapEntries: { path: string; images: string[] }[] = [
  { path: '/', images: [profileImg] },
  { path: '/about', images: [profileImg] },
  { path: '/projects', images: projects.map((p) => p.images[0]) },
  { path: '/contact', images: [profileImg] },
  ...projects.map((p) => ({ path: `/projects/${p.slug}`, images: p.images })),
];

export { SITE_URL };

// react-helmet-async v3 no-ops its legacy context-extraction API under React 19
// (see its own React19Dispatcher) — under React 19 <Helmet> just renders plain
// <title>/<meta>/<link> elements, which React natively hoists to the nearest
// rendered <head> in the tree, anywhere in the tree, including nested deep
// inside <App>. The sibling <head /> below exists purely to give that hoisting
// a target; scripts/prerender.mjs splits the resulting string on </head> to
// separate the hoisted tags from the rest of the page markup.
export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <head />
      <HelmetProvider>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>
  );
}
