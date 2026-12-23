import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { NAV } from '../lib/nav';
import { useHeader } from '../lib/useHeader';
import { Thread } from './Thread';

/** Lies on the water at the top of the page, and turns to dark stone once you scroll. Book is always in it. */
export function Header({ values, onBook }: { values: SiteValues; onBook: StartBooking }) {
  const { scrolled, open, setOpen } = useHeader();
  const logo = values['brand.logo'];
  const book = bookLink(onBook);
  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <a className="wordmark" href="#top" aria-label={`${values['brand.wordmark']}, top of the page`}>
        {logo ? <img src={logo.src} alt="" width={logo.width ?? 160} height={logo.height ?? 40} decoding="async" /> : values['brand.wordmark']}
      </a>
      <nav className="site-nav" aria-label="Sections">
        <ul role="list">
          {NAV.filter((item) => item.header !== false).map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <a
        className="header-book"
        href="#book"
        onClick={(e) => {
          setOpen(false);
          book(e);
        }}
      >
        <span>{values['hero.cta']}</span>
      </a>
      <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="phone-menu" onClick={() => setOpen((v) => !v)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="phone-menu" className="phone-menu" aria-label="Sections" hidden={!open}>
        <ul role="list">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <Thread rings={false} />
      </nav>
    </header>
  );
}
