export type EnvelopeSplashTone = 'champagne-lace' | 'sage-botanical' | 'blush-rose';

export interface EnvelopeSealSplashProps {
  envelopeTone?: EnvelopeSplashTone;
  sealText?: string;
  partner1Name: string;
  partner2Name: string;
  formattedDate: string;
  guestName: string | null;
  hasMusic: boolean;
  onOpen: () => void;
}
