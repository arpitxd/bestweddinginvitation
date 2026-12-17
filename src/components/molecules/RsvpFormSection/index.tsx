'use client';

import type { FormEvent } from 'react';
import { CheckCircle2, HeartHandshake, Send } from 'lucide-react';
import type { RsvpFormSectionProps } from './types';

export function RsvpFormSection({
  events,
  mode,
  guestName,
  status,
  adultsCount,
  childrenCount,
  attendingEventIds,
  message,
  fieldErrors,
  submitError,
  isSubmitting,
  isSubmitted,
  onGuestNameChange,
  onStatusChange,
  onAdultsCountChange,
  onChildrenCountChange,
  onToggleEvent,
  onMessageChange,
  onSubmit,
  onReset,
}: RsvpFormSectionProps) {
  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <section id="rsvp-section" className="inv-rsvp" aria-label="RSVP">
      <h2 className="inv-rsvp__heading">Kindly Respond (RSVP)</h2>

      <div className="inv-rsvp__card">
        {isSubmitted ? (
          <div className="inv-rsvp__success" role="status">
            <CheckCircle2 className="h-10 w-10" aria-hidden="true" />
            <h3 className="text-xl font-semibold">
              {status === 'attending'
                ? 'We are thrilled to celebrate with you!'
                : 'Thank you for letting us know'}
            </h3>
            <p className="text-sm opacity-85">
              {mode === 'demo'
                ? `Demo confirmation recorded for ${guestName}.`
                : `Your response has been saved for ${guestName}.`}
            </p>
            <button
              type="button"
              onClick={onReset}
              className="inv-events__maps-link"
            >
              Update RSVP
            </button>
          </div>
        ) : (
          <form onSubmit={handleFormSubmit} noValidate className="flex flex-col gap-5">
            {mode === 'preview' && (
              <p className="inv-rsvp__banner">
                Preview Mode: RSVP submissions become active once this invitation
                is published.
              </p>
            )}

            <div className="inv-rsvp__field">
              <label htmlFor="rsvp-guest-name" className="inv-rsvp__label">
                Your Name
              </label>
              <input
                id="rsvp-guest-name"
                type="text"
                value={guestName}
                placeholder="Enter your full name"
                onChange={(e) => onGuestNameChange(e.target.value)}
                className="inv-rsvp__input"
              />
              {fieldErrors.guestName && (
                <p role="alert" className="inv-rsvp__error">
                  {fieldErrors.guestName}
                </p>
              )}
            </div>

            <div className="inv-rsvp__field">
              <span className="inv-rsvp__label">Will you join us?</span>
              <div className="inv-rsvp__toggle-row" role="group" aria-label="Attendance choice">
                <button
                  type="button"
                  aria-pressed={status === 'attending'}
                  onClick={() => onStatusChange('attending')}
                  className={`inv-rsvp__toggle-btn ${
                    status === 'attending' ? 'inv-rsvp__toggle-btn--active' : ''
                  }`}
                >
                  Joyfully Accepts
                </button>
                <button
                  type="button"
                  aria-pressed={status === 'declined'}
                  onClick={() => onStatusChange('declined')}
                  className={`inv-rsvp__toggle-btn ${
                    status === 'declined' ? 'inv-rsvp__toggle-btn--active' : ''
                  }`}
                >
                  Regretfully Declines
                </button>
              </div>
            </div>

            {status === 'attending' && (
              <>
                <div className="inv-rsvp__counts">
                  <div className="inv-rsvp__field">
                    <label htmlFor="rsvp-adults" className="inv-rsvp__label">
                      Adults
                    </label>
                    <input
                      id="rsvp-adults"
                      type="number"
                      min={0}
                      max={20}
                      value={adultsCount}
                      onChange={(e) =>
                        onAdultsCountChange(Number(e.target.value) || 0)
                      }
                      className="inv-rsvp__input"
                    />
                  </div>

                  <div className="inv-rsvp__field">
                    <label htmlFor="rsvp-children" className="inv-rsvp__label">
                      Children
                    </label>
                    <input
                      id="rsvp-children"
                      type="number"
                      min={0}
                      max={20}
                      value={childrenCount}
                      onChange={(e) =>
                        onChildrenCountChange(Number(e.target.value) || 0)
                      }
                      className="inv-rsvp__input"
                    />
                  </div>
                </div>

                {events.length > 0 && (
                  <div className="inv-rsvp__events">
                    <span className="inv-rsvp__label">
                      Events you&apos;ll attend
                    </span>
                    {events.map((evt) => (
                      <label key={evt.id} className="inv-rsvp__checkbox-row">
                        <input
                          type="checkbox"
                          checked={attendingEventIds.includes(evt.id)}
                          onChange={() => onToggleEvent(evt.id)}
                        />
                        <span>{evt.title}</span>
                      </label>
                    ))}
                  </div>
                )}
              </>
            )}

            <div className="inv-rsvp__field">
              <label htmlFor="rsvp-message" className="inv-rsvp__label">
                Blessings &amp; Wishes (Optional)
              </label>
              <textarea
                id="rsvp-message"
                rows={3}
                value={message}
                placeholder="Write a warm note for the couple..."
                onChange={(e) => onMessageChange(e.target.value)}
                className="inv-rsvp__textarea"
              />
            </div>

            {submitError && (
              <p role="alert" className="inv-rsvp__error">
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting || mode === 'preview'}
              className="inv-rsvp__submit"
            >
              {status === 'attending' ? (
                <Send className="h-4 w-4" aria-hidden="true" />
              ) : (
                <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{isSubmitting ? 'Sending RSVP...' : 'Confirm RSVP'}</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
