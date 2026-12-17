'use client';

import type { FormEvent } from 'react';
import { Check, Copy, Link2, MessageCircle } from 'lucide-react';
import { AlertBanner } from '@/components/atoms/AlertBanner';
import { Button } from '@/components/atoms/Button';
import { Input } from '@/components/atoms/Input';
import {
  buildGuestInviteLink,
  buildGuestWhatsAppUrl,
} from '@/lib/rsvps/rsvpAnalytics';
import type { GuestLinkGeneratorProps } from './types';

export function GuestLinkGenerator({
  invitation,
  coupleTitle,
  baseUrl,
  guestNameInput,
  guestPhoneInput,
  previewGeneratedUrl,
  previewWhatsAppUrl,
  isSavingLink,
  linkError,
  copiedUrl,
  guestLinks,
  onGuestNameChange,
  onGuestPhoneChange,
  onSaveGuestLink,
  onCopyUrl,
}: GuestLinkGeneratorProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSaveGuestLink();
  };

  return (
    <section
      className="ui-guest-gen"
      aria-label="Personalized guest link generator"
    >
      <div>
        <h2 className="ui-guest-gen__title">
          Personalized WhatsApp Guest Link Generator
        </h2>
        <p className="mt-1 text-sm text-[#6b5a62]">
          Generates a personalized{' '}
          <code>
            {invitation.status === 'published'
              ? `/i/${invitation.slug}?to=...`
              : `/preview/${invitation.id}?to=...`}
          </code>{' '}
          invite link that greets guests by name and pre-fills their RSVP.
        </p>
      </div>

      {linkError && <AlertBanner tone="error" message={linkError} />}

      <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-3" noValidate>
        <Input
          id="guest-link-name"
          label="Guest Name"
          placeholder="e.g. Rahul Sharma"
          value={guestNameInput}
          onChange={(e) => onGuestNameChange(e.target.value)}
        />
        <Input
          id="guest-link-phone"
          label="Phone (Optional)"
          placeholder="+91 98765 43210"
          value={guestPhoneInput}
          onChange={(e) => onGuestPhoneChange(e.target.value)}
        />
        <div className="flex items-end">
          <Button
            type="submit"
            fullWidth
            isLoading={isSavingLink}
            leftIcon={<Link2 className="h-4 w-4" />}
          >
            Save Guest Link
          </Button>
        </div>
      </form>

      {previewGeneratedUrl && (
        <div className="ui-guest-gen__preview-box">
          <p className="ui-guest-gen__url">{previewGeneratedUrl}</p>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              leftIcon={
                copiedUrl === previewGeneratedUrl ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )
              }
              onClick={() => onCopyUrl(previewGeneratedUrl)}
            >
              {copiedUrl === previewGeneratedUrl ? 'Copied' : 'Copy Link'}
            </Button>

            <a
              href={previewWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#166534] px-3.5 text-sm font-semibold text-white hover:bg-[#14532d]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Send on WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      {guestLinks.length > 0 && (
        <div className="ui-guest-gen__list">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#6b5a62]">
            Saved Guest Links ({guestLinks.length})
          </h3>
          {guestLinks.map((link) => {
            const url = buildGuestInviteLink(
              baseUrl,
              invitation,
              link.guest_name
            );
            const waUrl = buildGuestWhatsAppUrl(
              coupleTitle,
              link.guest_name,
              url
            );

            return (
              <div key={link.id} className="ui-guest-gen__row">
                <div>
                  <p className="text-sm font-semibold text-[#26141d]">
                    {link.guest_name}
                  </p>
                  {link.phone && (
                    <p className="text-xs text-[#6b5a62]">{link.phone}</p>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onCopyUrl(url)}
                  >
                    {copiedUrl === url ? 'Copied' : 'Copy Link'}
                  </Button>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#166534] px-3 text-xs font-semibold text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
