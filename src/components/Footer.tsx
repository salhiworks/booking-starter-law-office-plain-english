import type { Business } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { NAV } from '../lib/nav';
import { Emphasis } from './Emphasis';
import { Disclosure } from './parts/Disclosure';

const YEAR = new Date().getFullYear();

/** The small print, set large, and then the few things a footer needs. */
export function Footer({ values, business, onBook }: { values: SiteValues; business: Business | null; onBook: StartBooking }) {
  const name = business?.name ?? values['brand.wordmark'];
  return (
    <footer className="site-footer">
      <section className="print" aria-labelledby="print-title">
        <h2 id="print-title" className="print__title">
          <Emphasis text={values['print.title']} />
        </h2>
        <ul className="print__list" role="list">
          {values['print.items'].map((p, i) => (
            <li key={`${i}-${p.text}`}>{p.text}</li>
          ))}
        </ul>
      </section>
      <div className="site-footer__end">
        <p className="site-footer__tagline">{values['footer.tagline']}</p>
        <nav aria-label="Footer">
          <ul role="list">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
            <li>
              <a href="#book" onClick={bookLink(onBook)}>
                {values['hero.cta']}
              </a>
            </li>
            <li>
              <a href="/admin/">Owner login</a>
            </li>
          </ul>
        </nav>
        <div className="site-footer__legal">
          <p>
            © {YEAR} {name}
          </p>
          <Disclosure values={values} />
        </div>
      </div>
    </footer>
  );
}
