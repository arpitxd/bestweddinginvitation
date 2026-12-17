'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryLightboxSectionProps } from './types';

export function GalleryLightboxSection({
  urls,
  coupleTitle,
  activeIndex,
  onSelectIndex,
  onClose,
  onPrev,
  onNext,
}: GalleryLightboxSectionProps) {
  const limitedUrls = urls.slice(0, 10);

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, onClose, onNext, onPrev]);

  if (limitedUrls.length === 0) {
    return null;
  }

  return (
    <section className="inv-gallery" aria-label="Wedding photo gallery">
      <h2 className="inv-gallery__heading">Captured Moments</h2>

      <div className="inv-gallery__grid">
        {limitedUrls.map((url, idx) => (
          <button
            key={`${url}-${idx}`}
            type="button"
            className="inv-gallery__thumb"
            aria-label={`View gallery photo ${idx + 1}`}
            onClick={() => onSelectIndex(idx)}
          >
            <img
              src={url}
              alt={`${coupleTitle} moment ${idx + 1}`}
              className="inv-gallery__img"
              loading="lazy"
            />
          </button>
        ))}
      </div>

      {activeIndex !== null && limitedUrls[activeIndex] && (
        <div
          className="inv-gallery__modal"
          role="dialog"
          aria-modal="true"
          aria-label="Photo lightbox"
        >
          <div className="inv-gallery__modal-inner">
            <button
              type="button"
              className="inv-gallery__btn inv-gallery__close"
              aria-label="Close lightbox"
              onClick={onClose}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <img
              src={limitedUrls[activeIndex]}
              alt={`${coupleTitle} photo ${activeIndex + 1}`}
              className="inv-gallery__modal-img"
            />

            <div className="inv-gallery__controls">
              <button
                type="button"
                className="inv-gallery__btn"
                aria-label="Previous photo"
                onClick={onPrev}
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <span className="text-sm">
                {activeIndex + 1} / {limitedUrls.length}
              </span>
              <button
                type="button"
                className="inv-gallery__btn"
                aria-label="Next photo"
                onClick={onNext}
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
