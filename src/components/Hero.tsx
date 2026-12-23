import { useState } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import { clauses } from '../lib/clauses';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { durationSpoken, ordered, priceTerms } from '../lib/services';

interface HeroProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

/**
 * First screen: one sentence of legal English on the paper, and what it means in the margin.
 * Every clause is a row of one grid shared by the h1 (left) and the plain English (right), so a clause and its
 * translation always stand on the same lines. On phones the translation slides in under its clause.
 */
export function Hero({ values, services, business, onBook }: HeroProps) {
  const [lit, setLit] = useState<number | null>(null);
  const rows = clauses(values['hero.title'], values['hero.notes']);
  const first = services.status === 'ready' ? (ordered(services.data)[0] ?? null) : null;
  const price = first ? priceTerms(first, business?.locale ?? 'en-US') : null;

  return (
    <section id="top" className={`deed${lit === null ? '' : ' is-reading'}`} aria-labelledby="hero-title" onKeyDown={(e) => e.key === 'Escape' && setLit(null)}>
      <h1 id="hero-title" className="deed__law">
        {rows.map((row, i) => (
          <span className={`clause${lit === i ? ' is-lit' : ''}`} style={{ '--n': i } as React.CSSProperties} key={i}>
            {row.before}
            {row.words && (
              <a
                className="term"
                href={`#gloss-${i + 1}`}
                aria-describedby={`gloss-${i + 1}`}
                onMouseEnter={() => setLit(i)}
                onMouseLeave={() => setLit(null)}
                onFocus={() => setLit(i)}
                onBlur={() => setLit(null)}
                onClick={(e) => {
                  e.preventDefault();
                  setLit(i);
                }}
              >
                {row.words}
              </a>
            )}
            <span className="clause__rule" aria-hidden="true" />
            {row.after}
          </span>
        ))}
      </h1>
      <p className="deed__plain">
        <span className="sr-only">In plain English: </span>
        {rows.map((row, i) => (
          <span className={`gloss${lit === i ? ' is-lit' : ''}`} style={{ '--n': i } as React.CSSProperties} id={`gloss-${i + 1}`} key={i}>
            <span className="gloss__text">{row.means} </span>
          </span>
        ))}
      </p>
      <p className="deed__intro">{values['hero.intro']}</p>
      <a className="deed__book" href="#book" onClick={bookLink(onBook)}>
        <span className="deed__cta">{values['hero.cta']}</span>
        {first && price && (
          <span className="deed__terms">
            {first.name}: {durationSpoken(first.durationMinutes)}
            {price.kind === 'request' ? '' : `, ${price.kind === 'free' ? 'free' : price.kind === 'from' ? `from ${price.amount}` : price.amount}`}
          </span>
        )}
      </a>
    </section>
  );
}
