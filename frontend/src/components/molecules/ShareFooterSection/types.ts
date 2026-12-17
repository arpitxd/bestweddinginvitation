export interface ShareFooterSectionProps {
  whatsAppHref: string;
  copiedLink: boolean;
  footerText: string;
  onCopyLink: () => void;
  onDownloadIcs: () => void;
}
