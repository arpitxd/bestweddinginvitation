'use client';

import { motion } from 'framer-motion';
import type { RsvpConfettiBurstProps } from './types';

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  rotate: number;
  delay: number;
}

const CONFETTI_PIECES: ConfettiPiece[] = [
  { id: 1, x: -110, y: -90, rotate: -140, delay: 0 },
  { id: 2, x: -75, y: -125, rotate: 95, delay: 0.04 },
  { id: 3, x: -35, y: -140, rotate: -65, delay: 0.02 },
  { id: 4, x: 0, y: -150, rotate: 120, delay: 0.05 },
  { id: 5, x: 38, y: -138, rotate: -90, delay: 0.03 },
  { id: 6, x: 78, y: -120, rotate: 155, delay: 0.06 },
  { id: 7, x: 112, y: -88, rotate: -120, delay: 0.02 },
  { id: 8, x: -92, y: -42, rotate: 85, delay: 0.07 },
  { id: 9, x: 96, y: -45, rotate: -75, delay: 0.08 },
  { id: 10, x: -55, y: -78, rotate: 170, delay: 0.05 },
  { id: 11, x: 56, y: -74, rotate: -165, delay: 0.04 },
  { id: 12, x: 15, y: -95, rotate: 70, delay: 0.09 },
];

const DEFAULT_PALETTE = ['#d4af37', '#f59e0b', '#e11d48', '#4f6354'];

export function RsvpConfettiBurst({
  active,
  palette = DEFAULT_PALETTE,
}: RsvpConfettiBurstProps) {
  if (!active) {
    return null;
  }

  return (
    <div className="prim-confetti" aria-hidden="true">
      {CONFETTI_PIECES.map((piece, idx) => (
        <motion.span
          key={piece.id}
          className="prim-confetti__piece"
          style={{
            backgroundColor: palette[idx % palette.length],
          }}
          initial={{ opacity: 0, x: 0, y: 0, scale: 0.5, rotate: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            x: piece.x,
            y: [0, piece.y, piece.y + 70],
            scale: [0.6, 1.15, 0.9],
            rotate: piece.rotate,
          }}
          transition={{
            duration: 1.4,
            delay: piece.delay,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
}
