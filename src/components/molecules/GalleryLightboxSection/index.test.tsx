import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { GalleryLightboxSection } from './index';

describe('GalleryLightboxSection molecule', () => {
  const urls = ['/demo/royal-gallery-1.svg', '/demo/royal-gallery-2.svg'];

  it('opens lightbox and triggers next/prev/close controls', () => {
    const onSelectIndex = vi.fn();
    const onNext = vi.fn();
    const onPrev = vi.fn();
    const onClose = vi.fn();

    const { rerender } = render(
      <GalleryLightboxSection
        urls={urls}
        coupleTitle="Aarav & Meera"
        activeIndex={null}
        onSelectIndex={onSelectIndex}
        onClose={onClose}
        onPrev={onPrev}
        onNext={onNext}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'View gallery photo 1' }));
    expect(onSelectIndex).toHaveBeenCalledWith(0);

    rerender(
      <GalleryLightboxSection
        urls={urls}
        coupleTitle="Aarav & Meera"
        activeIndex={0}
        onSelectIndex={onSelectIndex}
        onClose={onClose}
        onPrev={onPrev}
        onNext={onNext}
      />
    );

    expect(screen.getByRole('dialog', { name: 'Photo lightbox' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next photo' }));
    fireEvent.click(screen.getByRole('button', { name: 'Previous photo' }));
    fireEvent.click(screen.getByRole('button', { name: 'Close lightbox' }));

    expect(onNext).toHaveBeenCalledTimes(1);
    expect(onPrev).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
