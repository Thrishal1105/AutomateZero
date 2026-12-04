'use client';

import { useEffect, useState } from 'react';

/**
 * Delays attaching scroll-linked Motion trackers until the user actually scrolls,
 * keeping initial page load and Lighthouse TBT free of off-screen layout measurements.
 */
export function useHasScrolled() {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    if (window.scrollY > 1) {
      const id = window.requestAnimationFrame(() => setHasScrolled(true));
      return () => window.cancelAnimationFrame(id);
    }

    const onScroll = () => {
      if (window.scrollY > 1) {
        setHasScrolled(true);
        window.removeEventListener('scroll', onScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return hasScrolled;
}
