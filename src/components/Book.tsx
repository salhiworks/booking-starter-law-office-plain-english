import { useState } from 'react';
import { formatClockTime, formatDate } from '@profitstudio/booking-engine';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, ordered, priceLabel } from '../lib/services';
import { useNextTime } from '../lib/useNextTime';
import { BookingFallback } from './booking/BookingFallback';
import { Emphasis } from './Emphasis';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * The page is a document, so it ends the way one does: with a signature block. The blanks are already filled in
 * (the meeting is a real <select>, the day and hour are the engine's next free time for it).
 * While online booking is off every Book link lands here and <BookingFallback> says how to book instead.
 */
export function Book({ values, business, services, onRetry, onBook }: BookProps) {
  const [chosen, setChosen] = useState<string | null>(null);
  const ready = bookingReady(business, services);
  const list = services.status === 'ready' ? ordered(services.data) : [];
  const service = list.find((s) => s.id === chosen) ?? list[0] ?? null;
  const data = business.status === 'ready' ? business.data : null;
  const next = useNextTime(ready ? data : null, service);
  const locale = data?.locale ?? 'en-US';
  return (
    <section id="book" className="sign" aria-labelledby="book-title">
      {values['book.clause'] && <p className="sign__clause">{values['book.clause']}</p>}
      <h2 id="book-title" className="sign__title" style={{ '--len': values['book.title'].length } as React.CSSProperties}>
        <Emphasis text={values['book.title']} />
      </h2>
      {ready && service && data ? (
        <>
          <div className="blanks">
            <div className="blank blank--meeting">
              <label htmlFor="sign-meeting">Meeting</label>
              <select id="sign-meeting" value={service.id} onChange={(e) => setChosen(e.target.value)}>
                {list.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="blank">
              <span className="blank__label">Length and fee</span>
              <span className="blank__value">
                <span aria-hidden="true">{durationLabel(service.durationMinutes)}</span>
                <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>, {priceLabel(service, locale)}
              </span>
            </div>
            <div>
              <div className="blank" aria-live="polite">
                <span className="blank__label">{next ? 'Next free day and hour' : 'Day and hour'}</span>
                <span className="blank__value">
                  {next ? (
                    <>
                      <span>{formatDate(next.date, locale, { weekday: 'long', month: 'long', day: 'numeric' })},</span>{' '}
                      <span>{formatClockTime(next.slot.time, locale)}</span>
                    </>
                  ) : (
                    'whichever suits you'
                  )}
                </span>
              </div>
              <div className="sign__small">
                {values['book.intro'] && <p>{values['book.intro']}</p>}
                <p>{lastStep(data.policies.autoConfirm).text}</p>
              </div>
            </div>
            <a className="sign__book" href="#book" onClick={bookLink(onBook, service.id)}>
              Book this meeting
            </a>
          </div>
        </>
      ) : (
        <div className="sign__instead">
          <BookingFallback business={business} services={services} onRetry={onRetry} />
        </div>
      )}
    </section>
  );
}
