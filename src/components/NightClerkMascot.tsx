import type { ReactNode } from "react";

/* Copied from BlulumaHQ/nightclerk-shopify-automation src/components/site/Mascot.tsx — keep in sync; the face never changes. */

/**
 * NightClerk mascot — the app-icon clock as a head, the crescent moon as its fringe.
 * The face (clock hands at 1:50) never changes; only the body pose does.
 */

const NAVY = "#1F2B47";
const NIGHT = "#131B2E";
const MOON = "#F2D68A";
const STEEL = "#44527A";
const LIMB = "#3B4C78";
const FOOT = "#2D3B5F";
const STAR = "#9DBBF5";
const MINT = "#8FE0B8";

export type Pose = "idle" | "point" | "clipboard" | "wave" | "box" | "tag" | "magnifier" | "check";

/** Head = refined concept B icon without its tile, scaled 2x, clock centre at (0,-60). */
export function MascotHead({ outline = NIGHT }: { outline?: string }) {
  return (
    <g transform="translate(-40,-102) scale(2)">
      <circle cx="20" cy="21" r="12.5" fill={NAVY} stroke={MOON} strokeWidth="1.6" />
      <circle cx="30" cy="21" r=".8" fill={STEEL} />
      <circle cx="20" cy="31" r=".8" fill={STEEL} />
      <circle cx="10" cy="21" r=".8" fill={STEEL} />
      <path d="M20.37 4.62A3.6 3.6 0 1 0 23.21 9.82A3.0 3.0 0 0 1 20.37 4.62z" fill={MOON} stroke={outline} strokeWidth="1.4" paintOrder="stroke" />
      <path d="M20 21L13.50 17.25M20 21L24.10 18.13" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <circle cx="20" cy="21" r="1.7" fill="#FFFFFF" />
    </g>
  );
}

const HAND = "#6B7BA6";
const UPPER = 11; // upper arm length — identical for every pose and both sides
const FORE = 10; // piston forearm length

type Side = 1 | -1;
/** Robo arm from the shoulder. Angles in degrees from straight down; positive = away from the body. */
function arm(side: Side, a1: number, a2: number) {
  const r = (d: number) => (d * Math.PI) / 180;
  const sx = 27 * side, sy = -24;
  const ex = sx + side * UPPER * Math.sin(r(a1)), ey = sy + UPPER * Math.cos(r(a1));
  const hx = ex + side * FORE * Math.sin(r(a2)), hy = ey + FORE * Math.cos(r(a2));
  const f = (n: number) => Math.round(n * 10) / 10;
  const limbs = (
    <g>
      <line x1={sx} y1={sy} x2={f(ex)} y2={f(ey)} stroke={LIMB} strokeWidth={8} strokeLinecap="round" />
      <line x1={f(ex)} y1={f(ey)} x2={f(hx)} y2={f(hy)} stroke={STAR} strokeWidth={5} strokeLinecap="round" />
      <circle cx={f(ex)} cy={f(ey)} r={3} fill={HAND} />
      <circle cx={sx} cy={sy} r={3.5} fill={MOON} />
    </g>
  );
  const claw = (
    <g transform={`translate(${f(hx)} ${f(hy)}) rotate(${f(-side * a2)})`}>
      <rect x={-4} y={-2} width={8} height={5} rx={1.5} fill={HAND} />
      <path d="M-3 3q-3 5 0 8M3 3q3 5 0 8" stroke={MOON} strokeWidth={2.6} fill="none" strokeLinecap="round" />
    </g>
  );
  return { limbs, claw, tip: [f(hx + side * 9 * Math.sin(r(a2))), f(hy + 9 * Math.cos(r(a2)))] as const };
}
const A = (side: Side, a1: number, a2: number) => { const x = arm(side, a1, a2); return <>{x.limbs}{x.claw}</>; };
const IDLE_L = A(-1, 30, -6);
const IDLE_R = A(1, 30, -6);
const RAISE_R = A(1, 120, 150);

function Clipboard() {
  return (
    <g>
      <rect x={-58} y={-26} width={24} height={30} rx={3} fill="#E8EDF6" />
      <rect x={-52} y={-29} width={12} height={6} rx={2} fill={STEEL} />
      <path d="M-53 -16l2 2 4-4M-53 -7l2 2 4-4" stroke={MINT} strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-45 -15h8M-45 -6h8" stroke="#94A3B8" strokeWidth={2} strokeLinecap="round" />
    </g>
  );
}

const boxL = arm(-1, 22, -80), boxR = arm(1, 22, -80);
const clipL = arm(-1, 40, 20);

const POSES: Record<Pose, ReactNode> = {
  idle: <>{IDLE_L}{IDLE_R}</>,
  point: <>{IDLE_L}{A(1, 105, 125)}</>,
  wave: <>{IDLE_L}<g className="nc-wave">{A(1, 145, 170)}</g></>,
  clipboard: <>{IDLE_R}{clipL.limbs}<Clipboard />{clipL.claw}</>,
  box: (
    <>
      {boxL.limbs}{boxR.limbs}
      <rect x={-20} y={-22} width={40} height={30} rx={3} fill="#C9A65A" />
      <rect x={-3} y={-22} width={6} height={30} fill="#000" opacity={0.15} />
      <rect x={-15} y={-2} width={12} height={5} rx={1} fill="#FFF" opacity={0.6} />
      {boxL.claw}{boxR.claw}
    </>
  ),
  tag: (
    <>
      {IDLE_L}
      <g transform="rotate(-14 53 -50)">
        <path d="M43 -60h22l6 10-6 10H43z" fill={MOON} />
        <circle cx={48} cy={-50} r={2.4} fill={NIGHT} />
        <text x={59} y={-46.5} textAnchor="middle" fontSize={10} fontWeight={800} fill={NIGHT}>$</text>
      </g>
      {RAISE_R}
    </>
  ),
  magnifier: (
    <>
      {IDLE_L}
      <line x1={44} y1={-46} x2={49} y2={-54} stroke={STEEL} strokeWidth={4} strokeLinecap="round" />
      {RAISE_R}
      <circle cx={55} cy={-62} r={10} fill={STAR} fillOpacity={0.25} stroke={MOON} strokeWidth={3.5} />
    </>
  ),
  check: (
    <>
      {IDLE_L}{RAISE_R}
      <circle cx={52} cy={-60} r={13} fill={MINT} stroke={NIGHT} strokeWidth={2} />
      <path d="M46 -60l4.5 4.5 8-9" stroke={NIGHT} strokeWidth={3.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

/** Full mascot (Robo Clerk body, piston & claw arms), origin between the wheels. Drawn in roughly x -62..75, y -110..26. */
export function MascotFigure({ pose = "idle", outline }: { pose?: Pose; outline?: string }) {
  return (
    <g>
      <rect x={-6} y={-38} width={12} height={8} rx={2} fill={STEEL} />
      <rect x={-24} y={-31} width={48} height={36} rx={7} fill={NAVY} stroke={STAR} strokeWidth={2} />
      <rect x={-15} y={-25} width={30} height={16} rx={3} fill={NIGHT} />
      <text x={0} y={-13.5} textAnchor="middle" fontSize={9} fontWeight={700} fontFamily="monospace" fill={MINT}>OK</text>
      <circle cx={-14} cy={-2} r={2} fill={MINT} className="nc-led" />
      <circle cx={-7} cy={-2} r={2} fill={MOON} />
      <rect x={2} y={-4} width={14} height={4} rx={2} fill={STEEL} />
      <rect x={-16} y={5} width={32} height={8} rx={3} fill={FOOT} />
      <circle cx={-11} cy={18} r={7} fill="#0B1220" />
      <circle cx={11} cy={18} r={7} fill="#0B1220" />
      <circle cx={-11} cy={18} r={2.5} fill={STAR} />
      <circle cx={11} cy={18} r={2.5} fill={STAR} />
      {POSES[pose]}
      <MascotHead {...(outline ? { outline } : {})} />
    </g>
  );
}

const CSS = `
.nc-mascot{animation:nc-float 3.2s ease-in-out infinite}
@keyframes nc-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
.nc-wave{animation:nc-wave .9s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:0% 100%}
@keyframes nc-wave{from{transform:rotate(-8deg)}to{transform:rotate(14deg)}}
.nc-led{animation:nc-led 1.6s steps(2) infinite}
@keyframes nc-led{50%{opacity:.25}}
@media (prefers-reduced-motion: reduce){.nc-mascot,.nc-wave,.nc-led{animation:none!important}}
`;

/** Standalone mascot for page sections. `outline` should match the section background. */
export function Mascot({ pose = "idle", size = 140, outline = "#FFFFFF", className = "", label }: {
  pose?: Pose; size?: number; outline?: string; className?: string; label?: string;
}) {
  return (
    <svg viewBox="-66 -112 144 142" width={size} height={size * (142 / 144)} className={className}
      role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <style>{CSS}</style>
      <g className="nc-mascot"><MascotFigure pose={pose} outline={outline} /></g>
    </svg>
  );
}
