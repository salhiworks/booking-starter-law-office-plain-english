import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';

/** Two voices in one paragraph: the visitor asks in the margin's blue italics, the office answers in ink. */
export function Questions({ values }: { values: SiteValues }) {
  return (
    <section id="questions" className="questions" aria-labelledby="questions-title">
      <h2 id="questions-title" className="questions__title">
        <Emphasis text={values['questions.title']} />
      </h2>
      <div className="questions__list">
        {values['questions.items'].map((q, i) => (
          <div className="question" key={`${i}-${q.question}`}>
            <h3>{q.question}</h3> <p>{q.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
