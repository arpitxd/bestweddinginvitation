import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#2f1422',
          borderRadius: 40,
          border: '4px solid rgba(212, 175, 55, 0.7)',
        }}
      >
        <svg
          width="116"
          height="116"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 5.5C19.8 8.3 22 12.1 22 16.5V24H10V16.5C10 12.1 12.2 8.3 16 5.5Z"
            stroke="#d4af37"
            strokeWidth="1.6"
            fill="#d4af37"
            fillOpacity="0.14"
          />
          <circle cx="14" cy="17.5" r="3.2" stroke="#d4af37" strokeWidth="1.6" />
          <circle cx="18" cy="17.5" r="3.2" stroke="#b48332" strokeWidth="1.6" />
          <circle cx="16" cy="9.8" r="1.4" fill="#d4af37" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
