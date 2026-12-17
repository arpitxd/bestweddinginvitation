import { ImageResponse } from 'next/og';
import { BRAND } from '@/lib/brand';

export const alt = `${BRAND.name} — Interactive Digital Wedding Websites`;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #1b0914 0%, #2f1422 60%, #1b0914 100%)',
          color: '#fbf7f0',
          padding: '56px',
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            height: '100%',
            borderRadius: 32,
            border: '2px solid rgba(212, 175, 55, 0.45)',
            background: 'rgba(47, 20, 34, 0.65)',
            padding: '48px 64px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 84,
              height: 84,
              borderRadius: 22,
              background: '#2f1422',
              border: '2px solid rgba(212, 175, 55, 0.75)',
              marginBottom: 24,
            }}
          >
            <svg
              width="52"
              height="52"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M16 5.5C19.8 8.3 22 12.1 22 16.5V24H10V16.5C10 12.1 12.2 8.3 16 5.5Z"
                stroke="#d4af37"
                strokeWidth="1.6"
                fill="#d4af37"
                fillOpacity="0.15"
              />
              <circle cx="14" cy="17.5" r="3.2" stroke="#d4af37" strokeWidth="1.6" />
              <circle cx="18" cy="17.5" r="3.2" stroke="#b48332" strokeWidth="1.6" />
              <circle cx="16" cy="9.8" r="1.4" fill="#d4af37" />
            </svg>
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#d4af37',
              marginBottom: 16,
            }}
          >
            {BRAND.name}
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: 52,
              fontWeight: 700,
              lineHeight: 1.15,
              maxWidth: 880,
              color: '#fbf7f0',
              fontFamily: 'Georgia, serif',
              marginBottom: 20,
            }}
          >
            Interactive Digital Wedding Websites in 5 Minutes
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: 24,
              color: 'rgba(251, 247, 240, 0.82)',
              maxWidth: 780,
            }}
          >
            Working ?to= guest personalization · Music · WebP Galleries · Live RSVP Dashboard
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
