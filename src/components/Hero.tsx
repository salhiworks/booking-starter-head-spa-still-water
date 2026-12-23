import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import type { WaterOptions } from '../lib/water';
import { bookLink } from '../lib/bookLink';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';
import { Water } from './Water';

/** Where the thread lands in each crop of the photograph, and where the water ends and the hand and hair begin. */
const VIEWS: Record<string, WaterOptions> = {
  hero: { at: [0.4815, 0.418], still: { axis: 'x', from: 0.24, to: 0.44 }, pace: 2.1, strength: 0.95 },
  'hero-tall': { at: [0.305, 0.319], still: { axis: 'y', from: 0.74, to: 0.55 }, pace: 2.1, strength: 0.7, fine: 1.9 },
};

/** The basin from above. The headline runs down the calm half of the water. */
export function Hero({ values, onBook }: { values: SiteValues; onBook: StartBooking }) {
  const photo = values['hero.photo'];
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      {photo && (
        <div className="hero__water">
          <Photo
            image={photo}
            priority
            sizes="max(100vw, 177vh)"
            small={photo.src === '/photos/hero-1400.webp' ? { key: '/photos/hero-tall-780.webp', media: '(max-aspect-ratio: 999/1000)', sizes: 'max(100vw, 57vh)' } : undefined}
          />
          <Water views={VIEWS} />
        </div>
      )}
      <h1 id="hero-title" className="hero__title">
        <Emphasis text={values['hero.title']} />
      </h1>
      <div className="hero__foot">
        {values['hero.intro'] && <p>{values['hero.intro']}</p>}
        <a className="line-link" href="#book" onClick={bookLink(onBook)}>
          {values['hero.cta']}
        </a>
      </div>
    </section>
  );
}
