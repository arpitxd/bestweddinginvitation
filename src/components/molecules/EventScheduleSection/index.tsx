'use client';

import { Calendar, Clock, ExternalLink, MapPin } from 'lucide-react';
import { formatEventDateTime } from '@/lib/invite/formatters';
import type { EventScheduleSectionProps } from './types';

export function EventScheduleSection({ events }: EventScheduleSectionProps) {
  if (events.length === 0) {
    return null;
  }

  const sortedEvents = [...events].sort((a, b) => a.sort_order - b.sort_order);

  return (
    <section className="inv-events" aria-label="Wedding events schedule">
      <h2 className="inv-events__heading">Celebration Schedule</h2>

      <div className="inv-events__list">
        {sortedEvents.map((evt) => {
          const { dateLabel, timeLabel } = formatEventDateTime(evt.start_time);

          return (
            <article key={evt.id} className="inv-events__card">
              <div className="inv-events__top">
                <h3 className="inv-events__title">{evt.title}</h3>
                {evt.subtitle && (
                  <span className="inv-events__subtitle">{evt.subtitle}</span>
                )}
              </div>

              <div className="inv-events__meta">
                <span className="inv-events__meta-item">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>{dateLabel}</span>
                </span>
                {timeLabel && (
                  <span className="inv-events__meta-item">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>{timeLabel}</span>
                  </span>
                )}
                <span className="inv-events__meta-item">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {evt.venue_name}
                    {evt.venue_address ? ` · ${evt.venue_address}` : ''}
                  </span>
                </span>
              </div>

              {evt.description && (
                <p className="inv-events__desc">{evt.description}</p>
              )}

              {evt.maps_url && (
                <a
                  href={evt.maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inv-events__maps-link"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
