export type DoorRevealStyle =
  | 'royal-wood'
  | 'teal-marigold'
  | 'terracotta-gold'
  | 'emerald-gold';
export type DoorCrestIcon = 'ganesha' | 'lotus' | 'crescent' | 'monogram';

export interface DoorRevealSplashProps {
  doorStyle?: DoorRevealStyle;
  blessingText?: string;
  crestIcon?: DoorCrestIcon;
  monogramText?: string;
  partner1Name: string;
  partner2Name: string;
  formattedDate: string;
  guestName: string | null;
  hasMusic: boolean;
  onOpen: () => void;
}
