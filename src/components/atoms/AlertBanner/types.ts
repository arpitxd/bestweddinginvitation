export type AlertTone = 'info' | 'success' | 'error';

export interface AlertBannerProps {
  tone: AlertTone;
  message: string;
  title?: string;
}
