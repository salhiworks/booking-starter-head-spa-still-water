/** The page's sections, in order — the header, the phone menu and the footer all read this list. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#hour', label: 'The hour' },
  { href: '#services', label: 'Menu' },
  { href: '#scalp', label: 'Your scalp', header: false },
  { href: '#before', label: 'Before you come' },
  { href: '#visit', label: 'Visit' },
];
