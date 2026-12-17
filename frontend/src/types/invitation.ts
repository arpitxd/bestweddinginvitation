export type KnownTemplateId =
  | 'royal-heritage'
  | 'ivory-minimalist'
  | 'temple-lotus'
  | 'sunset-vows'
  | 'coastal-breeze'
  | 'nikah-emerald';
export type TemplateId = KnownTemplateId | (string & {});

export type MusicTrackId =
  | 'sunset-vows'
  | 'shehnai-royal'
  | 'acoustic-love'
  | 'flute-serene'
  | 'none';

export interface CoupleInfo {
  partner1Name: string;
  partner1Parents: string; // e.g. "Son of Khushal & Deepa Sharma"
  partner1PhotoUrl?: string;
  partner2Name: string;
  partner2Parents: string;
  partner2PhotoUrl?: string;
  heroPhotoUrl?: string;
  hashtag?: string; // e.g. "#PriyaWedsArjun"
}

export interface InvitationStory {
  headline: string;
  message: string;
  youtubeUrl?: string;
}

export interface VenueGuide {
  mainVenueName: string;
  address: string;
  mapsUrl: string;
  travelNotes: string[]; // Bullet points (dress code, parking, arrival time)
}

export interface LivestreamConfig {
  enabled: boolean;
  url?: string;
  note?: string;
}

export interface MusicConfig {
  enabled: boolean;
  trackId: MusicTrackId;
}

export interface BrandingConfig {
  customFooterText?: string; // Only applied if invitation.is_whitelabel === true
}

export interface FamiliesConfig {
  enabled?: boolean;
  bestComplimentsFrom?: string[];
  warmRegards?: string[];
  invitingWithPleasure?: string[];
}

export interface InvitationContent {
  couple: CoupleInfo;
  primaryDateIso: string; // Used for Countdown & Hero date display
  story: InvitationStory;
  venueGuide: VenueGuide;
  livestream?: LivestreamConfig;
  galleryUrls: string[]; // Up to 10 compressed WebP URLs
  music: MusicConfig;
  branding?: BrandingConfig;
  families?: FamiliesConfig;
  slugLocked?: boolean;
}

export type WorkspaceType = 'personal' | 'agency';
export type PlanTier =
  | 'free_preview'
  | 'standard'
  | 'signature'
  | 'planner_credit'
  | 'template_unlock'
  | (string & {});
export type InvitationStatus = 'draft' | 'published' | 'archived';
export type RsvpStatus = 'attending' | 'declined';
export type OrderType =
  | 'single_template'
  | 'single_standard'
  | 'single_signature'
  | 'planner_pack_5';
export type OrderStatus = 'created' | 'paid' | 'failed';

export interface Workspace {
  id: string;
  owner_id: string;
  type: WorkspaceType;
  name: string;
  agency_brand_name: string | null;
  credits_balance: number;
  created_at: string;
}

export interface InvitationRecord {
  id: string;
  workspace_id: string;
  slug: string;
  template_id: TemplateId;
  plan_tier: PlanTier;
  status: InvitationStatus;
  is_whitelabel: boolean;
  content_json: InvitationContent;
  created_at: string;
  updated_at: string;
}

export interface WeddingEventRecord {
  id: string;
  invitation_id: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  start_time: string;
  venue_name: string;
  venue_address: string | null;
  maps_url: string | null;
  sort_order: number;
}

export interface GuestLinkRecord {
  id: string;
  invitation_id: string;
  guest_name: string;
  phone: string | null;
  token: string;
  allowed_event_ids: string[] | null;
  created_at: string;
}

export interface RsvpRecord {
  id: string;
  invitation_id: string;
  guest_name: string;
  status: RsvpStatus;
  adults_count: number;
  children_count: number;
  attending_event_ids: string[];
  message: string | null;
  created_at: string;
}

export interface OrderRecord {
  id: string;
  workspace_id: string;
  invitation_id: string | null;
  order_type: OrderType;
  amount_inr: number;
  razorpay_order_id: string | null;
  razorpay_payment_id: string | null;
  status: OrderStatus;
  created_at: string;
}
