'use client';

import Link from 'next/link';
import {
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  ExternalLink,
  Sparkles,
  X,
} from 'lucide-react';
import { AlertBanner } from '@/components/atoms/AlertBanner';
import { Button } from '@/components/atoms/Button';
import { getTemplateEntry } from '@/templates/registry';
import type { PublishCheckoutModalProps } from './types';

export function PublishCheckoutModal({
  isOpen,
  mode,
  templateMeta,
  creditsBalance,
  isBusy,
  errorMessage,
  pendingMockOrder,
  publishedInvitation,
  creditsSuccessMessage,
  liveInviteUrl,
  copiedLiveUrl,
  onClose,
  onPublishWithCredit,
  onSelectPlan,
  onConfirmMockPayment,
  onCancelMockPayment,
  onCopyLiveUrl,
}: PublishCheckoutModalProps) {
  if (!isOpen) {
    return null;
  }

  const activeTemplate = templateMeta ?? getTemplateEntry('royal-heritage').meta;
  const formattedTemplatePrice = `₹${activeTemplate.priceInr.toLocaleString('en-IN')}`;
  const hasEnoughCredits = creditsBalance >= activeTemplate.creditsRequired;

  return (
    <div
      className="ui-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Publish and Checkout"
    >
      <div className="ui-checkout-modal">
        <div className="ui-modal-card__header">
          <div>
            <h2 className="ui-modal-card__title">
              {mode === 'credits_only'
                ? 'Buy Planner Credit Pack'
                : 'Publish Your Invitation'}
            </h2>
            <p className="text-sm text-[#6b5a62]">
              {mode === 'credits_only'
                ? 'Add 5 publish credits to your planner workspace.'
                : 'Remove preview watermarks and unlock your custom /i/[slug] invite link.'}
            </p>
          </div>

          <button
            type="button"
            aria-label="Close checkout modal"
            disabled={isBusy}
            onClick={onClose}
            className="ui-modal-card__close"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {errorMessage && <AlertBanner tone="error" message={errorMessage} />}
        {creditsSuccessMessage && (
          <AlertBanner tone="success" message={creditsSuccessMessage} />
        )}

        {publishedInvitation && mode === 'builder' ? (
          <div className="ui-checkout-modal__live-box" role="status">
            <CheckCircle2
              className="h-10 w-10 text-[#165934]"
              aria-hidden="true"
            />
            <h3 className="text-xl font-bold text-[#165934]">
              Invitation is Live!
            </h3>
            <p className="text-sm text-[#1e462f]">
              Your watermark is removed and guests can now RSVP at:
            </p>
            <p className="rounded-lg bg-white px-3 py-1.5 font-mono text-xs text-[#26141d] break-all">
              {liveInviteUrl}
            </p>

            <div className="flex flex-wrap justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                leftIcon={
                  copiedLiveUrl ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )
                }
                onClick={onCopyLiveUrl}
              >
                {copiedLiveUrl ? 'Link Copied' : 'Copy Link'}
              </Button>

              <Link
                href={`/i/${publishedInvitation.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#2f1422] px-4 text-sm font-semibold text-[#fbf7f0]"
              >
                <span>Open Live Invite</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ) : pendingMockOrder ? (
          <div className="ui-checkout-modal__mock-box">
            <h3 className="text-base font-bold text-[#26141d]">
              Simulated Razorpay Checkout (Mock Mode)
            </h3>
            <p className="text-sm text-[#524048]">
              Order <code>{pendingMockOrder.razorpayOrderId}</code> for{' '}
              <strong>₹{pendingMockOrder.amountInr.toLocaleString('en-IN')}</strong>{' '}
              is ready. Complete the simulated payment below to test the full
              publish &amp; credit unlock flow.
            </p>
            <div className="flex flex-wrap justify-end gap-2">
              <Button
                variant="ghost"
                disabled={isBusy}
                onClick={onCancelMockPayment}
              >
                Cancel
              </Button>
              <Button
                isLoading={isBusy}
                leftIcon={<CreditCard className="h-4 w-4" />}
                onClick={onConfirmMockPayment}
              >
                Complete Mock Payment
              </Button>
            </div>
          </div>
        ) : (
          <>
            {mode === 'builder' && hasEnoughCredits && (
              <div className="ui-checkout-modal__credit-banner">
                <div>
                  <p className="text-sm font-bold text-[#26141d]">
                    Planner Credit Available
                  </p>
                  <p className="text-xs text-[#543d25]">
                    Publish {activeTemplate.label} instantly using{' '}
                    {activeTemplate.creditsRequired} workspace credit.
                  </p>
                </div>
                <Button
                  isLoading={isBusy}
                  leftIcon={<Sparkles className="h-4 w-4" />}
                  onClick={onPublishWithCredit}
                >
                  Use {activeTemplate.creditsRequired} Planner Credit (Remaining:{' '}
                  {creditsBalance})
                </Button>
              </div>
            )}

            <div className="ui-checkout-modal__plans">
              {mode === 'builder' && (
                <article className="ui-checkout-modal__plan-card ui-checkout-modal__plan-card--recommended">
                  <div className="flex flex-col gap-1.5">
                    <span className="ui-checkout-modal__badge">
                      {activeTemplate.tierLabel} Template
                    </span>
                    <h3 className="text-base font-bold text-[#26141d]">
                      {activeTemplate.label}
                    </h3>
                    <p className="ui-checkout-modal__price">
                      {formattedTemplatePrice}
                    </p>
                    <p className="text-xs text-[#6b5a62]">
                      {activeTemplate.tagline}. Removes watermark and unlocks
                      custom /i/[slug] + live RSVPs.
                    </p>
                  </div>
                  <Button
                    fullWidth
                    isLoading={isBusy}
                    onClick={() => onSelectPlan('single_template')}
                  >
                    Publish {activeTemplate.label} — {formattedTemplatePrice}
                  </Button>
                </article>
              )}

              <article className="ui-checkout-modal__plan-card">
                <div className="flex flex-col gap-1.5">
                  <span className="ui-checkout-modal__badge">For Planners</span>
                  <h3 className="text-base font-bold text-[#26141d]">
                    Planner 5-Pack
                  </h3>
                  <p className="ui-checkout-modal__price">₹6,999</p>
                  <p className="text-xs text-[#6b5a62]">
                    ₹1,400/invite — adds 5 publish credits to your workspace,
                    valid across all templates.
                  </p>
                </div>
                <Button
                  variant={mode === 'credits_only' ? 'primary' : 'secondary'}
                  fullWidth
                  isLoading={isBusy}
                  onClick={() =>
                    onSelectPlan('planner_pack_5', mode === 'builder')
                  }
                >
                  Buy Planner 5-Pack
                </Button>
              </article>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
