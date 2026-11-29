import type { SVGProps } from 'react';

/**
 * Bluluma's own flat line icon set (24px grid, round joins), "offset duotone" style:
 * a navy line drawing plus one solid mint shape shifted down-right, like two print plates slightly out of register.
 * Accent colour can be overridden with the CSS variable --icon-accent.
 */
type P = SVGProps<SVGSVGElement> & { size?: number };

const Base = ({ size = 24, children, ...rest }: P & { children: React.ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>{children}</svg>
);
const accent = { fill: 'var(--icon-accent, #4fd1b0)', stroke: 'none', transform: 'translate(1.6 1.6)' } as const;

/** Receptionist: headset with mic */
export const IconReceptionist = (p: P) => <Base {...p}>
  <rect x="3.5" y="12" width="3.4" height="5.6" rx="1.7" {...accent} />
  <rect x="17.1" y="12" width="3.4" height="5.6" rx="1.7" {...accent} />
  <path d="M4.5 14v-1.5a7.5 7.5 0 0 1 15 0V14" />
  <rect x="3.5" y="12" width="3.4" height="5.6" rx="1.7" />
  <rect x="17.1" y="12" width="3.4" height="5.6" rx="1.7" />
  <path d="M18.8 17.6c0 1.9-1.6 3.4-3.6 3.4h-1.7" />
  <circle cx="12.4" cy="21" r="1" fill="currentColor" stroke="none" />
</Base>;

/** Sales: contact card with a rising arrow */
export const IconSales = (p: P) => <Base {...p}>
  <rect x="3" y="6" width="12" height="14" rx="2.4" {...accent} />
  <rect x="3" y="6" width="12" height="14" rx="2.4" />
  <circle cx="9" cy="11" r="2.1" />
  <path d="M5.8 17c.7-1.6 1.8-2.4 3.2-2.4s2.5.8 3.2 2.4" />
  <path d="M15.5 10.5 21 5" />
  <path d="M17.3 5H21v3.7" />
</Base>;

/** Marketing: megaphone with sound arcs */
export const IconMarketing = (p: P) => <Base {...p}>
  <path d="M3.5 10.2v3.6c0 .7.5 1.2 1.2 1.2h2.1l7.2 4.2V4.8L6.8 9H4.7c-.7 0-1.2.5-1.2 1.2Z" {...accent} />
  <path d="M3.5 10.2v3.6c0 .7.5 1.2 1.2 1.2h2.1l7.2 4.2V4.8L6.8 9H4.7c-.7 0-1.2.5-1.2 1.2Z" />
  <path d="m6.8 15 1.3 4.5" />
  <path d="M17.2 9.6a3.4 3.4 0 0 1 0 4.8" />
  <path d="M19.4 7.4a6.5 6.5 0 0 1 0 9.2" />
</Base>;

/** Assistant: invoice with a check */
export const IconAssistant = (p: P) => <Base {...p}>
  <path d="M6.6 3H14l4.5 4.5v11.9c0 .9-.7 1.6-1.6 1.6H6.6c-.9 0-1.6-.7-1.6-1.6V4.6C5 3.7 5.7 3 6.6 3Z" {...accent} />
  <path d="M6.6 3H14l4.5 4.5v11.9c0 .9-.7 1.6-1.6 1.6H6.6c-.9 0-1.6-.7-1.6-1.6V4.6C5 3.7 5.7 3 6.6 3Z" />
  <path d="M14 3v3.6c0 .5.4.9.9.9h3.6" />
  <path d="M8.3 10.5h6.4M8.3 13.4h4" />
  <path d="m9.2 17.3 1.5 1.4 2.9-3" />
</Base>;

/** General manager: screen with a trend line */
export const IconManager = (p: P) => <Base {...p}>
  <rect x="3" y="4" width="18" height="13" rx="2.4" {...accent} />
  <rect x="3" y="4" width="18" height="13" rx="2.4" />
  <path d="M9 20.5h6M12 17v3.5" />
  <path d="m6.5 13 3-3 2.4 1.9 4.4-4.4" />
  <circle cx="16.3" cy="7.5" r="1" fill="currentColor" stroke="none" />
</Base>;

/** Get found: magnifier with a spark */
export const IconFound = (p: P) => <Base {...p}>
  <circle cx="10.5" cy="10.5" r="6.5" {...accent} />
  <circle cx="10.5" cy="10.5" r="6.5" />
  <path d="m15.4 15.4 5.1 5.1" />
  <path d="M10.5 7.6c.3 1.5 1.1 2.3 2.6 2.6-1.5.3-2.3 1.1-2.6 2.6-.3-1.5-1.1-2.3-2.6-2.6 1.5-.3 2.3-1.1 2.6-2.6Z" />
</Base>;

/** Win the customer: target with an arrow */
export const IconWin = (p: P) => <Base {...p}>
  <circle cx="11" cy="13" r="3" {...accent} />
  <path d="M18 13a7 7 0 1 1-7-7" />
  <circle cx="11" cy="13" r="3" />
  <path d="M11 13 19.5 4.5" />
  <path d="M16 4.5h3.5V8" />
</Base>;

/** Serve them well: calendar with a heart */
export const IconServe = (p: P) => <Base {...p}>
  <path d="M3.5 9.5h17V7c0-1.1-.9-2-2-2h-13c-1.1 0-2 .9-2 2Z" {...accent} />
  <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
  <path d="M3.5 9.5h17M8 3v4M16 3v4" />
  <path d="M12 17.6 9.9 15.6a1.35 1.35 0 0 1 2.1-1.7 1.35 1.35 0 0 1 2.1 1.7Z" />
</Base>;

/** Back office: bars with a coin */
export const IconOffice = (p: P) => <Base {...p}>
  <path d="M4.5 20.5v-5h3v5ZM9 20.5V10h3v10.5ZM13.5 20.5v-4h3v4Z" {...accent} />
  <path d="M3 20.5h18" />
  <path d="M6 20.5v-6M10.5 20.5V10M15 20.5v-4" />
  <circle cx="18" cy="7" r="2.7" />
  <path d="M18 5.9v2.2" />
</Base>;

export const IconCheck = (p: P) => <Base {...p}><path d="m5 12.6 4.2 4L19 7.2" /></Base>;
export const IconArrow = (p: P) => <Base {...p}><path d="M4.5 12h15M13.5 6l6 6-6 6" /></Base>;

/** Location pin (local SEO) */
export const IconPin = (p: P) => <Base {...p}>
  <path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11Z" {...accent} />
  <path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11Z" />
  <circle cx="12" cy="10" r="2.4" />
</Base>;

/** AI answers: sparkles */
export const IconSpark = (p: P) => <Base {...p}>
  <path d="M10.5 3.5c.6 3.8 2.7 5.9 6.5 6.5-3.8.6-5.9 2.7-6.5 6.5-.6-3.8-2.7-5.9-6.5-6.5 3.8-.6 5.9-2.7 6.5-6.5Z" {...accent} />
  <path d="M10.5 3.5c.6 3.8 2.7 5.9 6.5 6.5-3.8.6-5.9 2.7-6.5 6.5-.6-3.8-2.7-5.9-6.5-6.5 3.8-.6 5.9-2.7 6.5-6.5Z" />
  <path d="M18.5 15c.2 1.2.9 1.9 2.1 2.1-1.2.2-1.9.9-2.1 2.1-.2-1.2-.9-1.9-2.1-2.1 1.2-.2 1.9-.9 2.1-2.1Z" />
</Base>;

/** Monthly report */
export const IconReport = (p: P) => <Base {...p}>
  <rect x="4.5" y="3" width="15" height="18" rx="2.4" {...accent} />
  <rect x="4.5" y="3" width="15" height="18" rx="2.4" />
  <path d="M8 7.5h5" />
  <path d="m8 16 2.8-3.2 2.4 1.8 2.8-3.6" />
</Base>;

/** Ads: cursor click */
export const IconClick = (p: P) => <Base {...p}>
  <path d="m8 7 11 4.6-5 1.6-1.6 5Z" {...accent} />
  <path d="m8 7 11 4.6-5 1.6-1.6 5Z" />
  <path d="m14.2 13.4 4.6 4.6" />
  <path d="M8 2.5v1.8M2.5 8h1.8M4.1 4.1l1.3 1.3" />
</Base>;

/** Lead funnel */
export const IconFunnel = (p: P) => <Base {...p}>
  <path d="M4 5h16l-6 7.5V19l-4 1.5v-8Z" {...accent} />
  <path d="M4 5h16l-6 7.5V19l-4 1.5v-8Z" />
</Base>;

/** Content and design: palette */
export const IconPalette = (p: P) => <Base {...p}>
  <circle cx="15" cy="8" r="2.3" {...accent} />
  <path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-1-.8-1.4-.8-2.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3Z" />
  <circle cx="7.6" cy="11.5" r="1" fill="currentColor" stroke="none" />
  <circle cx="10.2" cy="7.4" r="1" fill="currentColor" stroke="none" />
  <circle cx="15" cy="8" r="1" fill="currentColor" stroke="none" />
</Base>;

/** Video production: clapperboard */
export const IconVideo = (p: P) => <Base {...p}>
  <rect x="3" y="9" width="18" height="11.5" rx="2.2" {...accent} />
  <rect x="3" y="9" width="18" height="11.5" rx="2.2" />
  <path d="m3.4 8.6-.6-2.3a1 1 0 0 1 .7-1.2l14.6-3.9a1 1 0 0 1 1.2.7l.6 2.3Z" />
  <path d="m7.6 4.2 2.3 3.1M12.5 2.9l2.3 3.1" />
  <path d="M10.6 12.6v4.8l4-2.4Z" />
</Base>;

/** Comments and messages */
export const IconMessage = (p: P) => <Base {...p}>
  <path d="M5 4.5h14a2 2 0 0 1 2 2V15a2 2 0 0 1-2 2h-7l-4.5 3.5V17H5a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2Z" {...accent} />
  <path d="M5 4.5h14a2 2 0 0 1 2 2V15a2 2 0 0 1-2 2h-7l-4.5 3.5V17H5a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2Z" />
  <circle cx="8.5" cy="10.8" r="1" fill="currentColor" stroke="none" />
  <circle cx="12" cy="10.8" r="1" fill="currentColor" stroke="none" />
  <circle cx="15.5" cy="10.8" r="1" fill="currentColor" stroke="none" />
</Base>;

/** Website: globe */
export const IconGlobe = (p: P) => <Base {...p}>
  <path d="M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5Z" {...accent} />
  <circle cx="12" cy="12" r="8.5" />
  <path d="M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5Z" />
  <path d="M3.5 12h17" />
</Base>;

/** Branding: pen nib */
export const IconBrand = (p: P) => <Base {...p}>
  <path d="m12 3 6 6-2 8H8L6 9Z" {...accent} />
  <path d="m12 3 6 6-2 8H8L6 9Z" />
  <path d="M12 3v7.8" />
  <circle cx="12" cy="12.4" r="1.6" />
  <path d="M8 20.5h8" />
</Base>;

/** E-commerce: bag */
export const IconBag = (p: P) => <Base {...p}>
  <path d="M5 8h14l-1 12.5H6Z" {...accent} />
  <path d="M5 8h14l-1 12.5H6Z" />
  <path d="M9 10.5V7a3 3 0 0 1 6 0v3.5" />
</Base>;
