export interface InviteSplashProps {
  partner1Name: string;
  partner2Name: string;
  formattedDate: string;
  guestName?: string | null;
  hasMusic: boolean;
  onOpen: () => void;
}
