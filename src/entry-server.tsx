import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import type { HelmetServerState } from 'react-helmet-async';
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

export function render(url: string): { html: string; helmet: HelmetServerState } {
  const helmetContext: { helmet?: HelmetServerState } = {};

  const html = renderToString(
    <StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>
  );

  return { html, helmet: helmetContext.helmet! };
}
