import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** The first meeting: the first screen turned round. The clause is small now, and what it means is enormous. */
export function Meeting({ values }: { values: SiteValues }) {
  const photo = values['meeting.photo'];
  return (
    <section id="meeting" className="conduct" aria-labelledby="meeting-title">
      <h2 id="meeting-title" className="conduct__title">
        <Emphasis text={values['meeting.title']} />
      </h2>
      {photo && <Photo image={photo} sizes="(min-width: 900px) 34vw, 100vw" className="conduct__photo" />}
      <ol className="conduct__list">
        {values['meeting.clauses'].map((c, i) => (
          <li className="conduct__clause" key={`${i}-${c.plain}`}>
            <p className="conduct__law">{c.clause}</p>
            <p className="conduct__plain">{c.plain}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
