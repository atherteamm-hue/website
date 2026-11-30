import React, { useState, useEffect, lazy, Suspense } from 'react';
import { PageId } from './types.ts';
import { Navbar } from './components/Navbar.tsx';
import { VideoBackground } from './components/VideoBackground.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { PAGE_META } from './data/pageMeta.ts';
import { assetUrl, siteBasePath } from './utils/assetUrl.ts';
// The other pages (and everything they pull in — pdf-lib, the PDF tools,
// the member photos, the curriculum data) are split into their own chunks
// and fetched only when the visitor actually navigates there. This keeps the
// home page's critical-path bundle small.
const AcademicLibraryPage = lazy(() =>
  import('./pages/AcademicLibraryPage.tsx').then((m) => ({ default: m.AcademicLibraryPage }))
);
const TechnicalLibraryPage = lazy(() =>
  import('./pages/TechnicalLibraryPage.tsx').then((m) => ({ default: m.TechnicalLibraryPage }))
);
const AboutUsPage = lazy(() =>
  import('./pages/AboutUsPage.tsx').then((m) => ({ default: m.AboutUsPage }))
);

const PAGE_IDS: PageId[] = ['home', 'academic-library', 'technical-library', 'about-us'];

const isPageId = (value: string): value is PageId =>
  PAGE_IDS.includes(value as PageId);

/** Absolute path for a page, respecting a possible GitHub Pages subpath. */
const pathForPage = (page: PageId): string => {
  const base = siteBasePath();
  return page === 'home' ? `${base}/` : `${base}/${page}/`;
};

/** Resolve a URL (current location or the 404 redirect) to a page id. */
const parsePageFromUrl = (url: URL): PageId => {
  const base = siteBasePath();
  let pathname = url.pathname;
  if (base && (pathname === base || pathname.startsWith(`${base}/`))) {
    pathname = pathname.slice(base.length) || '/';
  }

  const segment = pathname.replace(/^\/+|\/+$/g, '');
  if (isPageId(segment)) return segment;

  // Keep old `#academic-library` bookmarks working after the route migration.
  const legacyHash = url.hash.replace(/^#/, '').split('?')[0];
  if (isPageId(legacyHash)) return legacyHash;

  return 'home';
};

/**
 * GitHub Pages serves `404.html` for unknown paths; that page stores the
 * original URL in sessionStorage and reloads the root. Restore it here before
 * the first render so direct links and shared URLs land on the right page.
 */
const restoreInitialRoute = (): PageId => {
  let redirect: string | null = null;
  try {
    redirect = sessionStorage.getItem('redirect');
    if (redirect) sessionStorage.removeItem('redirect');
  } catch {
    // Storage can be unavailable in private browsing; fall back to location.
  }

  const url = redirect
    ? new URL(redirect, window.location.href)
    : new URL(window.location.href);
  const page = parsePageFromUrl(url);
  const canonical = pathForPage(page);
  const current = `${window.location.pathname}${window.location.search}`;

  if (redirect || window.location.hash || current !== canonical) {
    window.history.replaceState(null, '', canonical);
  }
  return page;
};

const INITIAL_PAGE = restoreInitialRoute();

const PageFallback: React.FC = () => (
  <div className="relative z-[1] flex items-center justify-center min-h-screen" role="status" aria-live="polite">
    <span className="w-6 h-6 border-2 border-neutral-300 border-t-neutral-800 rounded-full animate-spin" />
    <span className="sr-only">Loading…</span>
  </div>
);

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(INITIAL_PAGE);

  // The curriculum flowchart is a 1 MB SVG and it is the LCP element of the
  // academic library page. Start fetching it the moment the visitor heads
  // there, so it downloads in parallel with the page's own code chunk
  // instead of only after React has rendered the <img>.
  useEffect(() => {
    if (currentPage !== 'academic-library') return;

    const href = assetUrl('flowchart-en.svg');
    if (document.querySelector(`link[data-preload-flowchart]`)) return;

    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = href;
    link.setAttribute('data-preload-flowchart', '');
    document.head.appendChild(link);
  }, [currentPage]);

  // Browser back/forward and legacy hash links.
  useEffect(() => {
    const syncFromLocation = () => {
      const page = parsePageFromUrl(new URL(window.location.href));
      setCurrentPage(page);
      if (window.location.hash || window.location.pathname !== pathForPage(page)) {
        window.history.replaceState(null, '', pathForPage(page));
      }
    };

    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  // Per-route title/social metadata. The static prerendered HTML files get the
  // same values at build time (see vite.config.ts) for crawlers and shares.
  useEffect(() => {
    const meta = PAGE_META[currentPage] ?? PAGE_META.home;
    const canonicalUrl = new URL(pathForPage(currentPage), window.location.origin).href;

    document.title = meta.title;
    const setContent = (selector: string, content: string) => {
      const element = document.head.querySelector<HTMLMetaElement>(selector);
      if (element) element.content = content;
    };
    setContent('meta[name="description"]', meta.description);
    setContent('meta[property="og:title"]', meta.ogTitle);
    setContent('meta[property="og:description"]', meta.ogDescription);
    setContent('meta[property="og:url"]', canonicalUrl);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [currentPage]);

  // Move keyboard focus to the new page heading after client-side navigation.
  useEffect(() => {
    const heading = document.querySelector<HTMLElement>('main h1');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  }, [currentPage]);

  const navigateTo = (page: PageId) => {
    if (page !== currentPage) {
      window.history.pushState(null, '', pathForPage(page));
      setCurrentPage(page);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative w-full min-h-screen text-black bg-white">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Background Video: Active and scrubbing across all pages */}
      <VideoBackground dimmed={currentPage !== 'home'} />

      {/* Navbar: Academic library ∙ Technical library ∙ About us & Join us */}
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      {/* Page Routing */}
      <main id="main-content">
        <div key={currentPage} className="page-enter">
          {currentPage === 'home' && <HomePage onNavigate={navigateTo} />}
          <Suspense fallback={<PageFallback />}>
            {currentPage === 'academic-library' && <AcademicLibraryPage />}
            {currentPage === 'technical-library' && <TechnicalLibraryPage />}
            {currentPage === 'about-us' && <AboutUsPage />}
          </Suspense>
        </div>
      </main>
    </div>
  );
}
