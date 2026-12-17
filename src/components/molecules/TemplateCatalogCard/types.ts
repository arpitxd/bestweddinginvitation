import type { TemplateMeta } from '@/templates/shared/types';
import type { TemplateId } from '@/types/invitation';

export interface TemplateCatalogCardProps {
  template: TemplateMeta;
  workspaceCreditsBalance?: number;
  isCreating?: boolean;
  isDisabled?: boolean;
  onUseTemplate: (templateId: TemplateId) => void;
}
