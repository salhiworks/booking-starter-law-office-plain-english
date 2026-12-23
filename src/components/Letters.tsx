import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, priceLabel, serviceFor } from '../lib/services';
import { Emphasis } from './Emphasis';

interface LettersProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

/** What people come in with: a pile of letters. Pointing at one slides the rest of the pile down, so you can read on. */
export function Letters({ values, services, business, onBook }: LettersProps) {
  const locale = business?.locale ?? 'en-US';
  const list = services.status === 'ready' ? services.data : [];
  return (
    <section id="letters" className="letters" aria-labelledby="letters-title">
      <h2 id="letters-title" className="letters__title">
        <Emphasis text={values['letters.title']} />
      </h2>
      <ol className="pile" role="list">
        {values['letters.items'].map((item, i) => {
          const service = serviceFor(list, item.service);
          return (
            <li className="letter" key={`${i}-${item.line}`}>
              <div className="letter__text">
                {item.greeting && <p className="letter__greeting">{item.greeting}</p>}
                <h3 className="letter__line">{item.line}</h3>
                {item.rest && <p className="letter__rest">{item.rest}</p>}
              </div>
              <div className="letter__margin">
                {item.note && <p className="note">{item.note}</p>}
                {service && (
                  <p className="letter__book">
                    <a className="book-link" href="#book" onClick={bookLink(onBook, service.id)}>
                      Book the {service.name}
                    </a>
                    <span className="letter__terms">
                      <span aria-hidden="true">{durationLabel(service.durationMinutes)}</span>
                      <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>, {priceLabel(service, locale)}
                    </span>
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
