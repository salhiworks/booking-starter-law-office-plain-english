import type { SiteValues } from '../lib/content';
import { siteContent } from '../content/site';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

const ORIGINAL = siteContent.sections.flatMap((s) => [...s.fields]).find((f) => f.id === 'table.photo')?.default as { src: string } | null;

/**
 * The table, with notes on the photograph, and what to bring. The notes point at places in the starter's own two
 * pictures (wide and tall), so they are printed as a plain line under the picture when the owner uses another one.
 */
export function Table({ values }: { values: SiteValues }) {
  const photo = values['table.photo'];
  const own = photo && photo.src !== ORIGINAL?.src;
  const notes = [
    { id: 'left', text: values['table.left'] },
    { id: 'middle', text: values['table.middle'] },
    { id: 'right', text: values['table.right'] },
  ].filter((n) => n.text);
  return (
    <section id="table" className="room" aria-labelledby="table-title">
      {photo && (
        <figure className={`table${own ? ' table--own' : ''}`}>
          <Photo image={photo} sizes="100vw" className="table__photo" small={{ key: '/photos/table-tall-800.webp', media: '(max-width: 699px)', sizes: '100vw' }} />
          {!own && notes.length > 0 && (
            <figcaption>
              {notes.map((n) => (
                <span className={`table__note table__note--${n.id} note`} key={n.id}>
                  {n.text}
                </span>
              ))}
            </figcaption>
          )}
        </figure>
      )}
      <div className="bring">
        <h2 id="table-title" className="bring__title">
          <Emphasis text={values['table.title']} />
        </h2>
        <ol className="bring__list" role="list">
          {values['table.bring'].map((b, i) => (
            <li key={`${i}-${b.text}`}>
              <span className="bring__exhibit">Exhibit {String.fromCharCode(65 + i)}</span>
              {b.text}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
