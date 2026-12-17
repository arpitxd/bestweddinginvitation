import {
  getAllTemplates,
  getTemplateEntry,
  isRegisteredTemplate,
} from '@/templates/registry';
import type { TemplateMeta } from '@/templates/shared/types';
import type { TemplateId } from '@/types/invitation';

export type InviteThemePreset = TemplateMeta;

export function getInviteThemePreset(templateId: TemplateId): TemplateMeta {
  return getTemplateEntry(templateId).meta;
}

export function getAllTemplateMetas(): TemplateMeta[] {
  return getAllTemplates().map((entry) => entry.meta);
}

export function isValidTemplateId(value: string): boolean {
  return isRegisteredTemplate(value);
}
