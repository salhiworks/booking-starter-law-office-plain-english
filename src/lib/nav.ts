/** The page's sections, in order — the header, the phone menu and the footer all read this list. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#letters', label: 'What people bring' },
  { href: '#services', label: 'Fees' },
  { href: '#meeting', label: 'The first meeting' },
  { href: '#questions', label: 'Questions' },
  { href: '#visit', label: 'Visit' },
];
