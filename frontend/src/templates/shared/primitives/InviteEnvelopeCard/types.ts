export type InviteEnvelopeTone =
  | 'maroon-gold'
  | 'sage-linen'
  | 'taupe-champagne'
  | 'emerald-gold';

export interface InviteEnvelopeCardProps {
  tone?: InviteEnvelopeTone;
  coupleNames: string;
  formattedDate: string;
  venueName: string;
  heroPhotoUrl?: string;
  note?: string;
}
