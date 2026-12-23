import { Fragment } from 'react';
import type { Business } from '@profitstudio/booking-engine';
import { telHref } from '../lib/contact';
import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';
import { Thread } from './Thread';

/** The room, then everything people ask before they come, read out as one quiet paragraph with pauses in it. */
export function Before({ values, business }: { values: SiteValues; business: Business | null }) {
  const photo = values['before.photo'];
  const items = values['before.items'].filter((item) => item.lead);
  const phone = business?.contact.phone;
  return (
    <section id="before" className="before" aria-labelledby="before-title">
      <div className="before__room">
        {photo && <Photo image={photo} sizes="(max-width: 760px) 200vw, 100vw" />}
        <h2 id="before-title" className="display">
          <Emphasis text={values['before.title']} />
        </h2>
      </div>
      {items.length > 0 && (
        <ul role="list" className="said">
          {items.map((item) => (
            <Fragment key={item.lead}>
              <li>
                <strong>{item.lead}</strong> <span>{item.text}</span>
              </li>{' '}
            </Fragment>
          ))}
          {phone && (
            <li>
              <strong>Something else?</strong> Call <a href={telHref(phone)}>{phone}</a>.
            </li>
          )}
        </ul>
      )}
      <Thread rings={false} />
    </section>
  );
}
