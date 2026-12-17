'use client';

import { motion } from 'framer-motion';
import type { AmbientParticleKind, AmbientParticlesProps } from './types';

interface ParticleSpec {
  id: number;
  leftPercent: number;
  durationSec: number;
  delaySec: number;
  driftX: number;
  scale: number;
}

const PARTICLE_SPECS: ParticleSpec[] = [
  { id: 1, leftPercent: 8, durationSec: 11, delaySec: 0, driftX: 18, scale: 0.9 },
  { id: 2, leftPercent: 20, durationSec: 14, delaySec: 1.5, driftX: -20, scale: 1.05 },
  { id: 3, leftPercent: 34, durationSec: 12.5, delaySec: 3.1, driftX: 14, scale: 0.85 },
  { id: 4, leftPercent: 49, durationSec: 13.5, delaySec: 0.8, driftX: -16, scale: 1 },
  { id: 5, leftPercent: 64, durationSec: 11.5, delaySec: 2.2, driftX: 22, scale: 0.95 },
  { id: 6, leftPercent: 78, durationSec: 14.5, delaySec: 1.1, driftX: -18, scale: 1.1 },
  { id: 7, leftPercent: 90, durationSec: 12, delaySec: 2.8, driftX: -12, scale: 0.88 },
  { id: 8, leftPercent: 14, durationSec: 15, delaySec: 4.2, driftX: 16, scale: 0.92 },
  { id: 9, leftPercent: 42, durationSec: 13, delaySec: 5.0, driftX: -14, scale: 0.8 },
  { id: 10, leftPercent: 72, durationSec: 12.8, delaySec: 3.9, driftX: 19, scale: 1 },
  { id: 11, leftPercent: 56, durationSec: 15.2, delaySec: 4.6, driftX: -22, scale: 0.9 },
  { id: 12, leftPercent: 85, durationSec: 13.8, delaySec: 5.5, driftX: 12, scale: 0.84 },
];

function ParticleGlyph({ kind }: { kind: AmbientParticleKind }) {
  switch (kind) {
    case 'rose-petals':
      return (
        <svg viewBox="0 0 20 20" className="h-4 w-4 text-[#d86b7a]">
          <path
            d="M10 2C14.5 4.2 17 8.5 15.5 13C14.2 16.8 10.6 18.2 7.2 16.5C3.5 14.6 3.5 9.2 6.8 5.2C8 3.8 9 2.7 10 2Z"
            fill="currentColor"
            fillOpacity="0.58"
          />
        </svg>
      );
    case 'marigold-petals':
      return (
        <svg viewBox="0 0 20 20" className="h-4 w-4 text-[#f59e0b]">
          <path
            d="M10 2C13.8 5 16 9 14.5 13.5C13 17 8.2 17.5 6 14.5C3.8 11.5 5 6.4 10 2Z"
            fill="currentColor"
            fillOpacity="0.64"
          />
        </svg>
      );
    case 'soft-hearts':
      return (
        <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 text-[#d98892]">
          <path
            d="M10 16.8C9.6 16.5 3 11.8 3 6.9C3 4.6 4.8 2.8 7 2.8C8.4 2.8 9.5 3.5 10 4.6C10.5 3.5 11.6 2.8 13 2.8C15.2 2.8 17 4.6 17 6.9C17 11.8 10.4 16.5 10 16.8Z"
            fill="currentColor"
            fillOpacity="0.5"
          />
        </svg>
      );
    case 'butterflies':
      return (
        <svg viewBox="0 0 24 20" className="h-4 w-5 text-[#fbbf24]">
          <path
            d="M12 10C9 4 2 3 2 8.5C2 12 6.5 13.5 11 11.5C7 14 6.5 18 9.5 18C11.2 18 12 15.5 12 12.5C12 15.5 12.8 18 14.5 18C17.5 18 17 14 13 11.5C17.5 13.5 22 12 22 8.5C22 3 15 4 12 10Z"
            fill="currentColor"
            fillOpacity="0.52"
          />
        </svg>
      );
    case 'gold-sparkles':
    default:
      return (
        <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 text-[#e6c25b]">
          <path
            d="M10 1L12.1 7.9L19 10L12.1 12.1L10 19L7.9 12.1L1 10L7.9 7.9L10 1Z"
            fill="currentColor"
            fillOpacity="0.65"
          />
        </svg>
      );
  }
}

export function AmbientParticles({
  kind,
  density = 'low',
}: AmbientParticlesProps) {
  const specs =
    density === 'medium' ? PARTICLE_SPECS : PARTICLE_SPECS.slice(0, 7);

  return (
    <div className="prim-particles" aria-hidden="true">
      {specs.map((spec) => (
        <motion.span
          key={`${kind}-${spec.id}`}
          className="prim-particles__item"
          style={{ left: `${spec.leftPercent}%` }}
          initial={{ y: -24, x: 0, opacity: 0, scale: spec.scale }}
          animate={{
            y: ['0vh', '104vh'],
            x: [0, spec.driftX, -spec.driftX * 0.5, 0],
            opacity: [0, 0.78, 0.72, 0],
            rotate: [0, 45, -30, 15],
          }}
          transition={{
            duration: spec.durationSec,
            delay: spec.delaySec,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <ParticleGlyph kind={kind} />
        </motion.span>
      ))}
    </div>
  );
}
