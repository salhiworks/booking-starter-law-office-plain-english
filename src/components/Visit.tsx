import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import { telHref } from '../lib/contact';
import type { Resource } from '../lib/resource';
import type { OpeningInfo } from '../lib/useOpening';
import { Emphasis } from './Emphasis';
import { Contact } from './parts/Contact';
import { Hours, OpenStatus } from './parts/Hours';
import { Photo } from './Photo';

interface VisitProps {
  values: SiteValues;
  business: Resource<Business>;
  opening: OpeningInfo;
  onRetry: () => void;
}

/** The door with the light on, the week, the way up, and the phone number as large as it deserves. */
export function Visit({ values, business, opening, onRetry }: VisitProps) {
  const photo = values['visit.photo'];
  const phone = business.status === 'ready' ? business.data.contact.phone : null;
  return (
    <section id="visit" className="premises" aria-labelledby="visit-title">
      {photo && <Photo image={photo} sizes="(min-width: 900px) 45vw, 100vw" className="premises__photo" />}
      <div className="premises__text">
        <h2 id="visit-title" className="premises__title">
          <Emphasis text={values['visit.title']} />
        </h2>
        {values['visit.note'] && <p className="premises__note">{values['visit.note']}</p>}
        <Contact business={business} />
        <div className="premises__hours">
          <h3>Hours of business</h3>
          <OpenStatus opening={opening} />
          <Hours business={business} opening={opening} onRetry={onRetry} />
        </div>
      </div>
      {phone && (
        <p className="phone">
          <span className="phone__clause">
            {values['visit.phoneClause']} <em className="em">{values['visit.phoneNote']}</em>
          </span>
          <a className="phone__number" href={telHref(phone)} style={{ '--len': phone.length } as React.CSSProperties}>
            {phone}
          </a>
        </p>
      )}
    </section>
  );
}
