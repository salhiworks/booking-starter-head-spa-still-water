import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';

/** The name, explained. 間 (ma) is drawn as what it is: a gate, and the sun showing through it. */
export function Name({ values }: { values: SiteValues }) {
  return (
    <section id="name" className="name" aria-labelledby="name-title">
      <h2 id="name-title" className="display">
        <Emphasis text={values['name.title']} />
      </h2>
      <div className="name__sign" lang="ja" role="img" aria-label="間, ma">
        <span aria-hidden="true">間</span>
        <span aria-hidden="true">間</span>
      </div>
      <div className="name__text">
        {values['name.text'] && <p>{values['name.text']}</p>}
        {values['name.more'] && <p>{values['name.more']}</p>}
      </div>
    </section>
  );
}
