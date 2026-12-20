import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { ScrollToTop } from './ScrollToTop';

/**
 * Shared application shell with skip-to-content accessibility link,
 * persistent navigation header, routed main region, and editorial footer.
 */
export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-plum focus:text-ivory focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:rounded-[2px]"
      >
        Skip to main content
      </a>

      <ScrollToTop />
      <Header />

      <main id="main-content" className="flex-1">
        <Suspense
          fallback={
            <div
              role="status"
              aria-live="polite"
              className="min-h-[60vh] bg-ivory flex items-center justify-center px-6 py-16 text-[0.9rem] font-medium text-ink-muted"
            >
              Loading page&hellip;
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
