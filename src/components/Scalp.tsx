import type { SiteValues } from '../lib/content';
import { Photo } from './Photo';
import { Thread } from './Thread';

/** One parting: what we do on the left of it, what we do not claim on the right. Then the shelf. */
export function Scalp({ values }: { values: SiteValues }) {
  const parting = values['scalp.photo'];
  const shelf = values['shelf.photo'];
  return (
    <section id="scalp" className="scalp" aria-labelledby="scalp-title">
      <div className="scalp__fall">
        <Thread rings={false} />
      </div>
      <div className="parting">
        {parting && <Photo image={parting} sizes="max(100vw, 177vh)" />}
        <h2 id="scalp-title">
          <span>{values['scalp.left']}</span> <span>{values['scalp.right']}</span>
        </h2>
        <p>{values['scalp.do']}</p>
        <p>{values['scalp.dont']}</p>
      </div>
      <div className="shelf">
        {shelf && <Photo image={shelf} sizes="(max-width: 760px) 178vw, 100vw" />}
        <h3>{values['shelf.title']}</h3>
        {values['shelf.text'] && <p>{values['shelf.text']}</p>}
      </div>
    </section>
  );
}
