import type { ComponentType } from 'react';
import { CoastalBreezeTemplate } from '@/templates/coastal-breeze';
import { COASTAL_BREEZE_META } from '@/templates/coastal-breeze/meta';
import { IvoryMinimalistTemplate } from '@/templates/ivory-minimalist';
import { IVORY_MINIMALIST_META } from '@/templates/ivory-minimalist/meta';
import { NikahEmeraldTemplate } from '@/templates/nikah-emerald';
import { NIKAH_EMERALD_META } from '@/templates/nikah-emerald/meta';
import { RoyalHeritageTemplate } from '@/templates/royal-heritage';
import { ROYAL_HERITAGE_META } from '@/templates/royal-heritage/meta';
import type {
  TemplateComponentProps,
  TemplateMeta,
} from '@/templates/shared/types';
import { SunsetVowsTemplate } from '@/templates/sunset-vows';
import { SUNSET_VOWS_META } from '@/templates/sunset-vows/meta';
import { TempleLotusTemplate } from '@/templates/temple-lotus';
import { TEMPLE_LOTUS_META } from '@/templates/temple-lotus/meta';
import type { KnownTemplateId } from '@/types/invitation';

export interface TemplateRegistryEntry {
  Component: ComponentType<TemplateComponentProps>;
  meta: TemplateMeta;
}

export const DEFAULT_TEMPLATE_ID: KnownTemplateId = 'royal-heritage';

export const TEMPLATE_REGISTRY: Record<string, TemplateRegistryEntry> = {
  'royal-heritage': {
    Component: RoyalHeritageTemplate,
    meta: ROYAL_HERITAGE_META,
  },
  'ivory-minimalist': {
    Component: IvoryMinimalistTemplate,
    meta: IVORY_MINIMALIST_META,
  },
  'temple-lotus': {
    Component: TempleLotusTemplate,
    meta: TEMPLE_LOTUS_META,
  },
  'sunset-vows': {
    Component: SunsetVowsTemplate,
    meta: SUNSET_VOWS_META,
  },
  'coastal-breeze': {
    Component: CoastalBreezeTemplate,
    meta: COASTAL_BREEZE_META,
  },
  'nikah-emerald': {
    Component: NikahEmeraldTemplate,
    meta: NIKAH_EMERALD_META,
  },
};

export function isRegisteredTemplate(id: string): boolean {
  return Object.prototype.hasOwnProperty.call(TEMPLATE_REGISTRY, id);
}

/**
 * Resolves a template entry by ID, falling back gracefully to `royal-heritage`
 * if an unknown template ID is encountered.
 */
export function getTemplateEntry(id: string): TemplateRegistryEntry {
  return TEMPLATE_REGISTRY[id] ?? TEMPLATE_REGISTRY[DEFAULT_TEMPLATE_ID];
}

export function getAllTemplates(): TemplateRegistryEntry[] {
  return Object.values(TEMPLATE_REGISTRY);
}
