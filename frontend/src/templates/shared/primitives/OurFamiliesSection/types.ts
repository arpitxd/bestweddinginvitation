import type { FamiliesConfig } from '@/types/invitation';

export type OurFamiliesTone = 'plum' | 'ivory' | 'maroon' | 'coastal' | 'emerald';

export interface OurFamiliesSectionProps {
  families?: FamiliesConfig;
  tone?: OurFamiliesTone;
}
