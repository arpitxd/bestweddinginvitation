import { renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useImagePreload } from './useImagePreload';

describe('useImagePreload hook', () => {
  it('preloads active and adjacent prev/next gallery images when lightbox opens', () => {
    const createdSrcs: string[] = [];
    const OriginalImage = window.Image;

    class MockImage {
      set src(value: string) {
        createdSrcs.push(value);
      }
    }

    vi.stubGlobal('Image', MockImage);

    const urls = ['/img-0.webp', '/img-1.webp', '/img-2.webp', '/img-3.webp'];
    renderHook(() => useImagePreload(urls, 0));

    expect(createdSrcs).toEqual(['/img-0.webp', '/img-3.webp', '/img-1.webp']);

    vi.stubGlobal('Image', OriginalImage);
  });
});
