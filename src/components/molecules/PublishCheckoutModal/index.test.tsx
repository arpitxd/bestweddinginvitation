import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getDemoInvitationBundle } from '@/lib/invite/demoInvitations';
import { getTemplateEntry } from '@/templates/registry';
import { PublishCheckoutModal } from './index';

describe('PublishCheckoutModal molecule', () => {
  it('displays exact selected template price, credit publish option, and planner 5-pack', () => {
    const onPublishWithCredit = vi.fn();
    const onSelectPlan = vi.fn();
    const royalMeta = getTemplateEntry('royal-heritage').meta;

    render(
      <PublishCheckoutModal
        isOpen
        mode="builder"
        templateMeta={royalMeta}
        creditsBalance={3}
        isBusy={false}
        errorMessage={null}
        pendingMockOrder={null}
        publishedInvitation={null}
        creditsSuccessMessage={null}
        liveInviteUrl=""
        copiedLiveUrl={false}
        onClose={vi.fn()}
        onPublishWithCredit={onPublishWithCredit}
        onSelectPlan={onSelectPlan}
        onConfirmMockPayment={vi.fn()}
        onCancelMockPayment={vi.fn()}
        onCopyLiveUrl={vi.fn()}
      />
    );

    const creditBtn = screen.getByRole('button', {
      name: /Use 1 Planner Credit \(Remaining: 3\)/i,
    });
    fireEvent.click(creditBtn);
    expect(onPublishWithCredit).toHaveBeenCalledTimes(1);

    expect(screen.getByText('₹2,999')).toBeInTheDocument();
    expect(screen.getByText('₹6,999')).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: 'Publish Royal Heritage — ₹2,999' })
    );
    expect(onSelectPlan).toHaveBeenCalledWith('single_template');
  });

  it('shows live invite confirmation state after publish', () => {
    const { invitation } = getDemoInvitationBundle('royal-heritage');

    render(
      <PublishCheckoutModal
        isOpen
        mode="builder"
        templateMeta={getTemplateEntry('royal-heritage').meta}
        creditsBalance={2}
        isBusy={false}
        errorMessage={null}
        pendingMockOrder={null}
        publishedInvitation={invitation}
        creditsSuccessMessage={null}
        liveInviteUrl="http://localhost:3000/i/aarav-weds-meera-demo"
        copiedLiveUrl={false}
        onClose={vi.fn()}
        onPublishWithCredit={vi.fn()}
        onSelectPlan={vi.fn()}
        onConfirmMockPayment={vi.fn()}
        onCancelMockPayment={vi.fn()}
        onCopyLiveUrl={vi.fn()}
      />
    );

    expect(screen.getByText('Invitation is Live!')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Open Live Invite/i })).toHaveAttribute(
      'href',
      '/i/aarav-weds-meera-demo'
    );
  });
});
