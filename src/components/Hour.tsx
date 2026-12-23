import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';
import { Thread } from './Thread';

const SIZES = [
  '(max-width: 760px) 88vw, 38vw',
  '(max-width: 760px) 88vw, 50vw',
  '(max-width: 760px) 178vw, 100vw',
  '(max-width: 760px) 88vw, 38vw',
  '(max-width: 760px) 80vw, 29vw',
];

/** One visit in five moments. The water that left the basin above falls from each photograph onto the next. */
export function Hour({ values }: { values: SiteValues }) {
  const photos = [values['hour.photo1'], values['hour.photo2'], values['hour.photo3'], values['hour.photo4'], values['hour.photo5']];
  const moments = values['hour.moments'].filter((m) => m.text).slice(0, photos.length);
  return (
    <section id="hour" className="hour" aria-labelledby="hour-title">
      <div className="hour__head">
        <h2 id="hour-title" className="display">
          <Emphasis text={values['hour.title']} />
        </h2>
        <Thread />
      </div>
      {moments.map((m, i) => {
        const photo = photos[i];
        return (
          <article className={`moment moment--${i + 1}`} key={i}>
            {photo && <Photo image={photo} sizes={SIZES[i]} />}
            <div className="moment__text">
              <h3>
                {m.minute}
                <span>min</span>
              </h3>
              <p>{m.text}</p>
            </div>
            <Thread />
          </article>
        );
      })}
    </section>
  );
}
