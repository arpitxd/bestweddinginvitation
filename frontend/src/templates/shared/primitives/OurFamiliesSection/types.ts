import type { CoupleInfo, FamiliesConfig } from '@/types/invitation';

export type OurFamiliesTone = 'plum' | 'ivory' | 'maroon' | 'coastal' | 'emerald';

export interface OurFamiliesSectionProps {
  families?: FamiliesConfig;
  couple?: CoupleInfo;
  tone?: OurFamiliesTone;
}
