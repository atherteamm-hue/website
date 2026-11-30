import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import { PAGE_META, SITE_URL } from './src/data/pageMeta.ts';

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/**
 * Emit a static HTML shell for every route. GitHub Pages serves these files
 * directly for `/academic-library`, `/about-us`, etc., so crawlers and link
 * previews see the right title/description even before React mounts. The app
 * then takes over with the same history-based routing on the client.
 */
const prerenderRoutes = (): Plugin => ({
  name: 'athar-prerender-routes',
  apply: 'build',
  enforce: 'post',
  closeBundle() {
    const indexPath = path.resolve('dist/index.html');
    if (!fs.existsSync(indexPath)) return;

    const template = fs.readFileSync(indexPath, 'utf8');
    for (const route of Object.keys(PAGE_META)) {
      if (route === 'home') continue;
      const meta = PAGE_META[route];
      const canonical = `${SITE_URL}/${route}/`;
      const html = template
        // The generated file lives one directory deeper than index.html.
        .replace(/(src|href)="\.\//g, '$1="../')
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`)
        .replace(/(<meta name="description" content=")[^"]*(")/, `$1${escapeHtml(meta.description)}$2`)
        .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${escapeHtml(meta.ogTitle)}$2`)
        .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${escapeHtml(meta.ogDescription)}$2`)
        .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${canonical}$2`)
        .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${canonical}$2`);

      const directory = path.resolve('dist', route);
      fs.mkdirSync(directory, { recursive: true });
      fs.writeFileSync(path.join(directory, 'index.html'), html);
    }
  },
});

export default defineConfig(() => {
  return {
    base: './',
    plugins: [react(), tailwindcss(), prerenderRoutes()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname || '.', '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
