export type AmbientParticleKind =
  | 'rose-petals'
  | 'marigold-petals'
  | 'soft-hearts'
  | 'gold-sparkles'
  | 'butterflies';

export type AmbientParticleDensity = 'low' | 'medium';

export interface AmbientParticlesProps {
  kind: AmbientParticleKind;
  density?: AmbientParticleDensity;
}
