/**
 * Resolve a site-root asset path against the deployed site root.
 *
 * The build uses `base: './'`, so `import.meta.env.BASE_URL` is relative and
 * cannot be used directly at runtime: on a prerendered route such as
 * `/academic-library/` it would resolve to `/academic-library/flowchart.svg`
 * instead of `/flowchart.svg`. In production the bundled module always lives
 * in `<site root>/assets/`, so its own URL is a reliable root anchor. In dev,
 * Vite serves public assets from BASE_URL on the current origin.
 */
const siteRoot = (): string => {
  if (import.meta.env.DEV) {
    return new URL(import.meta.env.BASE_URL || '/', window.location.origin).href;
  }
  return new URL(/* @vite-ignore */ '../', import.meta.url).href;
};

export function assetUrl(path: string): string {
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#|data:)/i.test(path)) return path;
  return new URL(path.replace(/^\/+/, ''), siteRoot()).href;
}

/** The pathname of the site root, without a trailing slash. */
export function siteBasePath(): string {
  return new URL(siteRoot()).pathname.replace(/\/+$/, '');
}
