import { useEffect, useRef } from 'react';

/**
 * Preloads the active gallery image and its immediate neighbors (`idx - 1`, `idx + 1`)
 * whenever the lightbox opens or the active slide changes.
 */
export function useImagePreload(urls: string[], activeIndex: number | null): void {
  const preloadedRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (activeIndex === null || typeof window === 'undefined' || urls.length === 0) {
      return;
    }

    const candidateIndices = [
      activeIndex,
      (activeIndex - 1 + urls.length) % urls.length,
      (activeIndex + 1) % urls.length,
    ];

    candidateIndices.forEach((index) => {
      const url = urls[index];
      if (!url || preloadedRef.current.has(url)) {
        return;
      }

      preloadedRef.current.add(url);
      const img = new window.Image();
      img.src = url;
    });
  }, [urls, activeIndex]);
}
