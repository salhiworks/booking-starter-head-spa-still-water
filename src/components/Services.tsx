import type { CSSProperties } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationSpoken, ordered, priceLabel, splitDescription } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Notice } from './Notice';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/** The longest board is wet almost to the top; a menu of short rituals never looks like a menu of long ones. */
const FULL = 130;

/** The menu: cypress boards standing side by side, each one wet as far as its minutes go. */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-US';
  const list = services.status === 'ready' ? ordered(services.data) : [];
  const full = Math.max(FULL, ...list.map((s) => s.durationMinutes * 1.08));
  const across = list.length > 6 ? Math.ceil(list.length / 2) : list.length;
  return (
    <section id="services" className="menu" aria-labelledby="services-title">
      <div className="menu__head">
        <h2 id="services-title" className="display">
          <Emphasis text={values['services.title']} />
        </h2>
        {values['services.intro'] && <p>{values['services.intro']}</p>}
      </div>
      {services.status === 'loading' && <span className="skeleton skeleton--block menu__wait" />}
      {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
        <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
          <p>We couldn't load the menu just now.</p>
        </Notice>
      )}
      {list.length > 0 && (
        <ul role="list" className="boards" style={{ '--across': across } as CSSProperties}>
          {list.map((s, i) => {
            const d = splitDescription(s.description);
            return (
              <li key={s.id} className="board" style={{ '--i': i % across, '--wet': `${((s.durationMinutes / full) * 100).toFixed(1)}%` } as CSSProperties}>
                <span className="board__wood" aria-hidden="true">
                  <span className="board__grain">
                    <span className="board__wet" />
                  </span>
                </span>
                <p className="board__time">
                  <span aria-hidden="true">
                    {s.durationMinutes}
                    <small>min</small>
                  </span>
                  <span className="sr-only">{durationSpoken(s.durationMinutes)}</span>
                </p>
                <div className="board__what">
                  <h3>{s.name}</h3>
                  {d.lead && <p>{d.lead}</p>}
                </div>
                <div className="board__foot">
                  <span className="board__price">{priceLabel(s, locale)}</span>
                  <a className="board__book" href="#book" onClick={bookLink(onBook, s.id)}>
                    Book<span className="sr-only"> {s.name}</span>
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
