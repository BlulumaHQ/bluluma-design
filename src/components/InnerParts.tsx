import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { IconArrow as ArrowRight } from "@/components/BrandIcons";
import { Button } from "@/components/ui/button";
import "@/styles/services.css";
import "@/styles/inner.css";

/** Building blocks for the inner pages (Dec 2026). Each page picks the form that fits its content; no card rows. */

type Photo = { src: string; alt: string; w: number; h: number; pos?: string };
export type Tt = (en: string, zh: string) => string;

/** Navy copy on the left, a real photo bleeding off the right edge. */
export function PhotoHero({ photo, title, accent, children, crumb }: { photo: Photo; title: string; accent?: string; children?: ReactNode; crumb?: ReactNode }) {
  const sm = photo.src.replace(/\.webp$/, "-sm.webp");
  return (
    <section className="svx-hero site-dark">
      <img className="svx-hero-photo" src={photo.src} srcSet={`${sm} 900w, ${photo.src} ${photo.w}w`} sizes="(max-width: 900px) 100vw, 56vw" width={photo.w} height={photo.h} alt={photo.alt} style={photo.pos ? { objectPosition: photo.pos } : undefined} {...{ fetchpriority: "high" }} />
      <div className="site-container ait-hero">
        <div className="svx-hero-copy">
          {crumb}
          <h1>{title}{accent && <><br /><span>{accent}</span></>}</h1>
          {children}
        </div>
      </div>
    </section>
  );
}

/** White opening with a very large headline; the page's own content follows close behind. */
export function LightHero({ title, sub, children, crumb }: { title: string; sub?: string; children?: ReactNode; crumb?: ReactNode }) {
  return (
    <section className="in-hero"><div className="site-container">
      {crumb}
      <div className="in-hero-row"><h1>{title}</h1>{sub && <p>{sub}</p>}</div>
      {children}
    </div></section>
  );
}

/** Full-width closing band: headline left, one action right. */
export function FinalBand({ title, body, to, href, label }: { title: string; body: string; to?: string; href?: string; label: string }) {
  const lines = title.split(/(?<=[.?]) /);
  return (
    <section className="svx-final site-dark"><div className="site-container">
      <h2>{lines.map((l) => <span key={l}>{l} </span>)}</h2>
      <div><p>{body}</p><Button asChild variant="siteLight">{to ? <Link to={to}>{label}</Link> : <a href={href}>{label}</a>}</Button></div>
    </div></section>
  );
}

/** Steps that really happen in order, joined by one line. */
export function Steps({ items }: { items: { h: string; b: string }[] }) {
  return (
    <ol className="in-steps" style={{ ["--n" as string]: items.length }}>
      {items.map((s) => <li key={s.h}><h3>{s.h}</h3><p>{s.b}</p></li>)}
    </ol>
  );
}

/** Oversized link rows that run the full width of the page. */
export function IndexList({ items }: { items: { to: string; title: string; body: string }[] }) {
  return (
    <ul className="svx-index">
      {items.map((s) => (
        <li key={s.to}><Link to={s.to}><span className="site-container"><strong>{s.title}</strong><span>{s.body}</span><ArrowRight size={30} /></span></Link></li>
      ))}
    </ul>
  );
}
