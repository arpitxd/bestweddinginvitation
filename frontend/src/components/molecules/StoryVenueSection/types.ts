import type { LivestreamConfig, VenueGuide } from '@/types/invitation';

export interface StoryVenueSectionProps {
  embedVideoUrl: string | null;
  venueGuide: VenueGuide;
  livestream?: LivestreamConfig;
}
