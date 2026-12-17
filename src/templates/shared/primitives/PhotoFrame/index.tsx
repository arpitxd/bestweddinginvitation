'use client';
/* eslint-disable @next/next/no-img-element */

import type { PhotoFrameProps } from './types';

export function PhotoFrame({
  src,
  alt,
  shape,
  caption,
  className = '',
}: PhotoFrameProps) {
  return (
    <figure className={`prim-photo-frame prim-photo-frame--${shape} ${className}`}>
      <div className="prim-photo-frame__inner">
        <img src={src} alt={alt} className="prim-photo-frame__img" />

        {shape === 'floral-wreath' && (
          <svg
            viewBox="0 0 120 120"
            className="prim-photo-frame__svg-ring"
            aria-hidden="true"
          >
            <circle
              cx="60"
              cy="60"
              r="56"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <circle cx="22" cy="24" r="3.5" fill="currentColor" />
            <circle cx="98" cy="24" r="3.5" fill="currentColor" />
            <circle cx="22" cy="96" r="3" fill="currentColor" fillOpacity="0.7" />
            <circle cx="98" cy="96" r="3" fill="currentColor" fillOpacity="0.7" />
          </svg>
        )}

        {shape === 'marigold-arch' && (
          <svg
            viewBox="0 0 140 44"
            className="prim-photo-frame__marigold-crown"
            aria-hidden="true"
          >
            <path
              d="M8 38 Q70 -6 132 38"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            {[24, 46, 70, 94, 116].map((cx, index) => (
              <circle
                key={cx}
                cx={cx}
                cy={index === 2 ? 12 : index === 1 || index === 3 ? 17 : 26}
                r="5.2"
                fill={index % 2 === 0 ? '#fb923c' : '#fde047'}
              />
            ))}
          </svg>
        )}
      </div>

      {caption && <figcaption className="prim-photo-frame__caption">{caption}</figcaption>}
    </figure>
  );
}
