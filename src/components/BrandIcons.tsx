import type { SVGProps } from 'react';

/**
 * Bluluma's own flat line icon set (24px grid, 1.6 stroke, round joins).
 * Each icon has one softly filled accent shape so the set reads as designed, not stock.
 */
type P = SVGProps<SVGSVGElement> & { size?: number };

const Base = ({ size = 24, children, ...rest }: P & { children: React.ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>{children}</svg>
);
const accent = { fill: 'currentColor', fillOpacity: 0.16, stroke: 'none' } as const;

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
  <path d="M14 3v3.6c0 .5.4.9.9.9h3.6" {...accent} />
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
  <circle cx="18" cy="7" r="2.7" {...accent} />
  <path d="M3 20.5h18" />
  <path d="M6 20.5v-6M10.5 20.5V10M15 20.5v-4" />
  <circle cx="18" cy="7" r="2.7" />
  <path d="M18 5.9v2.2" />
</Base>;

export const IconCheck = (p: P) => <Base {...p}><path d="m5 12.6 4.2 4L19 7.2" /></Base>;
export const IconArrow = (p: P) => <Base {...p}><path d="M4.5 12h15M13.5 6l6 6-6 6" /></Base>;
