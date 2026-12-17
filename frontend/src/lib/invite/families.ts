import type { CoupleInfo, FamiliesConfig } from '@/types/invitation';

export interface ResolvedFamiliesContent {
  bestComplimentsFrom: string[];
  warmRegards: string[];
  invitingWithPleasure: string[];
  isUsingDefaults: boolean;
}

export function cleanFamilyLines(lines: string[] | undefined): string[] {
  return (lines ?? []).map((line) => line.trim()).filter(Boolean);
}

export function extractFamilySurname(
  fullName: string | undefined,
  fallback: string
): string {
  const cleaned = (fullName ?? '').trim();
  if (!cleaned) return fallback;
  const parts = cleaned.split(/\s+/).filter(Boolean);
  return parts.length > 1 ? parts[parts.length - 1] : parts[0];
}

function formatParentBlessingLine(parentText: string | undefined): string | null {
  const cleaned = (parentText ?? '').trim();
  if (!cleaned) return null;
  const stripped = cleaned
    .replace(/^(daughter|son)\s+of\s+/i, '')
    .trim();
  return stripped || cleaned;
}

export function buildDefaultFamiliesLines(couple?: CoupleInfo): {
  bestComplimentsFrom: string[];
  warmRegards: string[];
  invitingWithPleasure: string[];
} {
  const brideParents = formatParentBlessingLine(couple?.partner2Parents);
  const groomParents = formatParentBlessingLine(couple?.partner1Parents);

  const parentLines = [brideParents, groomParents].filter(
    (line): line is string => Boolean(line)
  );

  const bestComplimentsFrom =
    parentLines.length > 0
      ? parentLines
      : ['Parents & Elders of Both Families'];

  const brideSurname = extractFamilySurname(couple?.partner2Name, '');
  const groomSurname = extractFamilySurname(couple?.partner1Name, '');

  const warmRegards =
    brideSurname && groomSurname
      ? [
          `Grandparents, Aunts, Uncles & Loved Ones of the ${brideSurname} & ${groomSurname} Families`,
        ]
      : ['Grandparents, Aunts, Uncles & Elders of Both Families'];

  const invitingWithPleasure = [
    'All Brothers, Sisters, Cousins & Dear Friends awaiting your presence',
  ];

  return {
    bestComplimentsFrom,
    warmRegards,
    invitingWithPleasure,
  };
}

/**
 * Multi-line sample family credits used by the Builder "Pre-fill Sample Names" action.
 */
export function buildSampleFamiliesLines(couple?: CoupleInfo): {
  bestComplimentsFrom: string[];
  warmRegards: string[];
  invitingWithPleasure: string[];
} {
  const brideSurname = extractFamilySurname(couple?.partner2Name, 'Sharma');
  const groomSurname = extractFamilySurname(couple?.partner1Name, 'Verma');

  return {
    bestComplimentsFrom: [
      `Mr. Rajesh ${brideSurname} - Mrs. Kavita ${brideSurname}`,
      `Mr. Suresh ${brideSurname} - Mrs. Anita ${brideSurname}`,
      `Mr. Vikram ${groomSurname} - Mrs. Sunita ${groomSurname}`,
      `Mr. Anil ${groomSurname} - Mrs. Rekha ${groomSurname} (Bhaiya - Bhabhi)`,
    ],
    warmRegards: [
      `Smt. Kamla Devi ${brideSurname} (Dadi)`,
      `Shri Mohan Lal ${groomSurname} - Smt. Shanti ${groomSurname} (Dada - Dadi)`,
      `Mr. Ramesh Gupta - Mrs. Neelam Gupta (Mama - Mami)`,
    ],
    invitingWithPleasure: [
      `Rohan, Priya & Aditya ${brideSurname}`,
      `Kunal, Sneha & Ishaan ${groomSurname}`,
      'All Cousins, Nephews, Nieces & Dear Friends',
    ],
  };
}

/**
 * Resolves the "Our Families" blessing groups for any invitation.
 * - Returns `null` only when the host explicitly opts out (`families.enabled === false`).
 * - Returns custom non-empty lines whenever provided.
 * - Falls back to dignified defaults derived from `couple` when `families` is undefined or empty.
 */
export function resolveFamiliesContent(input: {
  families?: FamiliesConfig;
  couple?: CoupleInfo;
}): ResolvedFamiliesContent | null {
  if (input.families?.enabled === false) {
    return null;
  }

  const bestComplimentsFrom = cleanFamilyLines(
    input.families?.bestComplimentsFrom
  );
  const warmRegards = cleanFamilyLines(input.families?.warmRegards);
  const invitingWithPleasure = cleanFamilyLines(
    input.families?.invitingWithPleasure
  );

  if (
    bestComplimentsFrom.length > 0 ||
    warmRegards.length > 0 ||
    invitingWithPleasure.length > 0
  ) {
    return {
      bestComplimentsFrom,
      warmRegards,
      invitingWithPleasure,
      isUsingDefaults: false,
    };
  }

  const defaults = buildDefaultFamiliesLines(input.couple);
  return {
    ...defaults,
    isUsingDefaults: true,
  };
}
