export type SaveTheDateFrameStyle =
  | 'arch-shehnai'
  | 'oval-pearl'
  | 'deckle-floral'
  | 'minimal-grid';

export interface SaveTheDateCalendarProps {
  primaryDateIso: string;
  frameStyle?: SaveTheDateFrameStyle;
  subtitle?: string;
}
