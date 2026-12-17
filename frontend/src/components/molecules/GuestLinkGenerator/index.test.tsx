import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getDemoInvitationBundle } from '@/lib/invite/demoInvitations';
import { GuestLinkGenerator } from './index';

describe('GuestLinkGenerator molecule', () => {
  it('displays personalized ?to= preview URL, Copy Link, and WhatsApp CTA', () => {
    const { invitation } = getDemoInvitationBundle('royal-heritage');
    const onCopyUrl = vi.fn();
    const previewUrl =
      'http://localhost:3000/i/aarav-weds-meera-demo?to=Rahul%20Sharma';

    render(
      <GuestLinkGenerator
        invitation={invitation}
        coupleTitle="Aarav Singhania & Meera Kapoor"
        baseUrl="http://localhost:3000"
        guestNameInput="Rahul Sharma"
        guestPhoneInput=""
        previewGeneratedUrl={previewUrl}
        previewWhatsAppUrl="https://wa.me/?text=Hello"
        isSavingLink={false}
        linkError={null}
        copiedUrl={null}
        guestLinks={[]}
        onGuestNameChange={vi.fn()}
        onGuestPhoneChange={vi.fn()}
        onSaveGuestLink={vi.fn()}
        onCopyUrl={onCopyUrl}
      />
    );

    expect(screen.getByText(previewUrl)).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Send on WhatsApp/i })
    ).toHaveAttribute('href', 'https://wa.me/?text=Hello');

    fireEvent.click(screen.getByRole('button', { name: /Copy Link/i }));
    expect(onCopyUrl).toHaveBeenCalledWith(previewUrl);
  });
});
