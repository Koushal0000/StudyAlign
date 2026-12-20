import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Resets scroll promptly on route changes, or aligns cleanly to a hash anchor
 * even when the target route loads lazily.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return undefined;
    }

    const targetId = hash.slice(1);
    let cancelled = false;
    let attempts = 0;

    const scrollToHash = () => {
      if (cancelled) return;
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
        return;
      }
      if (attempts < 12) {
        attempts += 1;
        window.requestAnimationFrame(scrollToHash);
      }
    };

    scrollToHash();
    return () => {
      cancelled = true;
    };
  }, [pathname, hash]);

  return null;
}
