import type { Business, Service } from '@profitstudio/booking-engine';
import { formatClockTime, formatDate } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import type { WaterOptions } from '../lib/water';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { ordered, serviceFor } from '../lib/services';
import { useNextTime } from '../lib/useNextTime';
import { BookingFallback } from './booking/BookingFallback';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';
import { Water } from './Water';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

const VIEWS: Record<string, WaterOptions> = { basin: { at: [0.4815, 0.418], pace: 1.9, strength: 1.05 } };

/** The basin of the first screen with nobody in it. The thread that fell through the page lands here. */
export function Book({ values, business, services, onRetry, onBook }: BookProps) {
  const ready = bookingReady(business, services);
  const b = business.status === 'ready' ? business.data : null;
  const list = services.status === 'ready' ? ordered(services.data) : [];
  const service = serviceFor(list, values['book.next'] ?? '') ?? list[0] ?? null;
  const next = useNextTime(b, service);
  const photo = values['book.photo'];
  return (
    <section id="book" className="basin" aria-labelledby="book-title">
      {photo && (
        <div className="basin__water">
          <Photo image={photo} sizes="max(100vw, 177vh)" />
          <Water views={VIEWS} />
        </div>
      )}
      <h2 id="book-title" className="display">
        <Emphasis text={values['book.title']} />
      </h2>
      <div className="basin__foot">
        {ready && b ? (
          <>
            {next && service && (
              <p className="basin__next">
                {service.name} is next free on{' '}
                <a href="#book" onClick={bookLink(onBook, service.id)}>
                  {formatDate(next.date, b.locale, { weekday: 'long', month: 'long', day: 'numeric' })} at {formatClockTime(next.slot.time, b.locale)}
                  <span className="sr-only">. Book {service.name}</span>
                </a>
                .
              </p>
            )}
            <a className="line-link" href="#book" onClick={bookLink(onBook)}>
              {values['hero.cta']}
            </a>
            <p className="basin__last">{lastStep(b.policies.autoConfirm).text}</p>
          </>
        ) : (
          <BookingFallback business={business} services={services} onRetry={onRetry} />
        )}
      </div>
    </section>
  );
}
