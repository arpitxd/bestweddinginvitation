'use client';

import Link from 'next/link';
import { ArrowLeft, Download, Edit3 } from 'lucide-react';
import { Button } from '@/components/atoms/Button';
import { GuestLinkGenerator } from '@/components/molecules/GuestLinkGenerator';
import { RsvpSummaryCards } from '@/components/molecules/RsvpSummaryCards';
import type { RsvpFilterMode } from '@/lib/rsvps/rsvpAnalytics';
import type { RsvpCommandCenterProps } from './types';

export function RsvpCommandCenter({
  invitation,
  events,
  summary,
  filteredRsvps,
  filter,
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
  onChangeFilter,
  onExportCsv,
  onGuestNameChange,
  onGuestPhoneChange,
  onSaveGuestLink,
  onCopyUrl,
}: RsvpCommandCenterProps) {
  const eventTitleMap = new Map(events.map((e) => [e.id, e.title]));

  const filters: Array<{ id: RsvpFilterMode; label: string }> = [
    { id: 'all', label: `All (${summary.totalResponses})` },
    { id: 'attending', label: `Attending (${summary.attendingResponses})` },
    { id: 'declined', label: `Declined (${summary.declinedResponses})` },
  ];

  return (
    <div className="ui-rsvp-center">
      <header className="ui-rsvp-center__header">
        <div>
          <Link
            href="/dashboard"
            className="mb-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#524048] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Dashboard</span>
          </Link>
          <h1 className="text-2xl font-bold text-[#26141d]">
            {coupleTitle} — RSVPs &amp; Guest Links
          </h1>
        </div>

        <Link
          href={`/builder/${invitation.id}`}
          className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#dfd6cb] bg-white px-3.5 text-sm font-semibold text-[#26141d] hover:bg-[#faf6f0]"
        >
          <Edit3 className="h-4 w-4" aria-hidden="true" />
          <span>Edit Invitation</span>
        </Link>
      </header>

      <RsvpSummaryCards summary={summary} />

      <GuestLinkGenerator
        invitation={invitation}
        coupleTitle={coupleTitle}
        baseUrl={baseUrl}
        guestNameInput={guestNameInput}
        guestPhoneInput={guestPhoneInput}
        previewGeneratedUrl={previewGeneratedUrl}
        previewWhatsAppUrl={previewWhatsAppUrl}
        isSavingLink={isSavingLink}
        linkError={linkError}
        copiedUrl={copiedUrl}
        guestLinks={guestLinks}
        onGuestNameChange={onGuestNameChange}
        onGuestPhoneChange={onGuestPhoneChange}
        onSaveGuestLink={onSaveGuestLink}
        onCopyUrl={onCopyUrl}
      />

      <section className="ui-rsvp-center__table-card" aria-label="Guest responses">
        <div className="ui-rsvp-center__controls">
          <div className="ui-rsvp-center__filters" role="group" aria-label="Filter responses">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => onChangeFilter(item.id)}
                className={`ui-rsvp-center__filter-btn ${
                  filter === item.id ? 'ui-rsvp-center__filter-btn--active' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            leftIcon={<Download className="h-4 w-4" />}
            onClick={onExportCsv}
          >
            Export CSV
          </Button>
        </div>

        {filteredRsvps.length === 0 ? (
          <p className="py-6 text-center text-sm text-[#6b5a62]">
            No RSVPs match the selected filter yet.
          </p>
        ) : (
          <div className="ui-rsvp-center__table-wrap">
            <table className="ui-rsvp-center__table">
              <thead>
                <tr>
                  <th>Guest</th>
                  <th>Status</th>
                  <th>Party Size</th>
                  <th>Events</th>
                  <th>Blessings &amp; Notes</th>
                </tr>
              </thead>
              <tbody>
                {filteredRsvps.map((rsvp) => {
                  const eventNames = (rsvp.attending_event_ids ?? [])
                    .map((id) => eventTitleMap.get(id) ?? id)
                    .join(', ');

                  return (
                    <tr key={rsvp.id}>
                      <td className="font-semibold">{rsvp.guest_name}</td>
                      <td className="capitalize">{rsvp.status}</td>
                      <td>
                        {rsvp.status === 'attending'
                          ? `${rsvp.adults_count}A + ${rsvp.children_count}C`
                          : '0'}
                      </td>
                      <td>{eventNames || '—'}</td>
                      <td>{rsvp.message || '—'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
