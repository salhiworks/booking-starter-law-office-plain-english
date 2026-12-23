import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, groups, priceLabel, splitDescription } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Notice } from './Notice';
import { Photo } from './Photo';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/** Schedule A: the fees, under the edge of a very thick contract. The groups are said in the margin. */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-US';
  const photo = values['services.photo'];
  return (
    <section id="services" className="schedule" aria-labelledby="services-title">
      {photo && (
        <figure className="pages">
          <Photo image={photo} sizes="100vw" className="pages__photo" />
          {values['services.photoNote'] && <figcaption className="pages__note note">{values['services.photoNote']}</figcaption>}
        </figure>
      )}
      <div className="schedule__head">
        <h2 id="services-title" className="schedule__title">
          <Emphasis text={values['services.title']} />
        </h2>
        {values['services.intro'] && <p className="schedule__intro">{values['services.intro']}</p>}
      </div>
      {services.status === 'loading' && <span className="skeleton skeleton--block" />}
      {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
        <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
          <p>We couldn't load the fees just now.</p>
        </Notice>
      )}
      {services.status === 'ready' &&
        groups(services.data).map((g) => (
          <div className="part-of" key={g.id}>
            {g.label ? <h3 className="part-of__label note">{g.label}</h3> : <span />}
            <ul className="fees" role="list">
              {g.services.map((s) => {
                const { lead, goodFor } = splitDescription(s.description);
                return (
                  <li className="fee" key={s.id}>
                    <strong className="fee__name">{s.name}</strong>
                    <span className="fee__length">
                      <span aria-hidden="true">{durationLabel(s.durationMinutes)}</span>
                      <span className="sr-only">{durationSpoken(s.durationMinutes)}</span>
                    </span>
                    <span className="fee__price">{priceLabel(s, locale)}</span>
                    <p className="fee__text">
                      {lead}
                      {goodFor && <span className="fee__for"> For {goodFor[0].toLowerCase() + goodFor.slice(1)}.</span>}
                    </p>
                    <a className="fee__book book-link" href="#book" onClick={bookLink(onBook, s.id)}>
                      Book<span className="sr-only"> the {s.name}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
    </section>
  );
}
