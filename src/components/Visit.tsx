import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import type { OpeningInfo } from '../lib/useOpening';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';
import { Contact } from './parts/Contact';
import { Hours, OpenStatus } from './parts/Hours';

interface VisitProps {
  values: SiteValues;
  business: Resource<Business>;
  opening: OpeningInfo;
  onRetry: () => void;
}

/** Back in the daylight: the door, the address, and the week side by side. */
export function Visit({ values, business, opening, onRetry }: VisitProps) {
  const photo = values['visit.photo'];
  return (
    <section id="visit" className="visit" aria-labelledby="visit-title">
      {photo && <Photo image={photo} sizes="(max-width: 760px) 100vw, 58vw" />}
      <div className="visit__words">
        <h2 id="visit-title" className="display">
          <Emphasis text={values['visit.title']} />
        </h2>
        {values['visit.note'] && <p>{values['visit.note']}</p>}
      </div>
      <Contact business={business} />
      <div className="visit__week">
        <OpenStatus opening={opening} />
        <Hours business={business} opening={opening} onRetry={onRetry} />
      </div>
    </section>
  );
}
