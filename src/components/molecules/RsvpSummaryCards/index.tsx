'use client';

import type { RsvpSummaryCardsProps } from './types';

export function RsvpSummaryCards({ summary }: RsvpSummaryCardsProps) {
  return (
    <section className="ui-rsvp-summary" aria-label="RSVP statistics">
      <div className="ui-rsvp-summary__cards">
        <div className="ui-rsvp-summary__card">
          <span className="ui-rsvp-summary__label">Total Responses</span>
          <span className="ui-rsvp-summary__value">{summary.totalResponses}</span>
          <span className="ui-rsvp-summary__sub">
            {summary.attendingResponses} attending
          </span>
        </div>

        <div className="ui-rsvp-summary__card">
          <span className="ui-rsvp-summary__label">Confirmed Headcount</span>
          <span className="ui-rsvp-summary__value">
            {summary.totalConfirmedHeadcount}
          </span>
          <span className="ui-rsvp-summary__sub">
            {summary.confirmedAdults} adults · {summary.confirmedChildren}{' '}
            children
          </span>
        </div>

        <div className="ui-rsvp-summary__card">
          <span className="ui-rsvp-summary__label">Declined</span>
          <span className="ui-rsvp-summary__value">
            {summary.declinedResponses}
          </span>
          <span className="ui-rsvp-summary__sub">Regretfully unable</span>
        </div>
      </div>

      {summary.eventBreakdown.length > 0 && (
        <div className="ui-rsvp-summary__events">
          <h2 className="text-sm font-bold text-[#26141d]">
            Event-by-Event Confirmed Headcount
          </h2>
          <div className="ui-rsvp-summary__event-grid">
            {summary.eventBreakdown.map((evt) => (
              <div key={evt.eventId} className="ui-rsvp-summary__event-chip">
                <span className="font-medium text-[#36272e]">{evt.title}</span>
                <span className="font-bold text-[#7d5320]">
                  {evt.guestCount} guests
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
