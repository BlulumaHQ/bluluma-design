import { Link } from "react-router-dom";
import SiteFinalCTA from "@/components/SiteFinalCTA";
import { LightHero, type Tt } from "@/components/InnerParts";
import { pick, type CaseStory, type Shot } from "@/lib/caseStories";
import "@/styles/case-story.css";

const Img = ({ shot, tt, eager }: { shot: Shot; tt: Tt; eager?: boolean }) => (
  <img src={tt(shot.src, shot.srcZh ?? shot.src)} width={shot.w} height={shot.h} alt={pick(shot.alt, tt)} loading={eager ? "eager" : "lazy"} />
);

/** Long case study: facts, both sites, the problem, what we did, what exists now, client quote, FAQ. */
export default function CaseStoryPage({ story, industry, tt }: { story: CaseStory; industry: string; tt: Tt }) {
  return (
    <div className="home-page industry-theme in-page">
      <LightHero title={pick(story.title, tt)} sub={pick(story.lead, tt)} crumb={<p className="in-crumb"><Link to="/case-studies">{tt("Case Studies", "案例研究")}</Link> / {industry}</p>} />

      <div className={`site-container cst-hero${story.hero.length === 3 ? " is-three" : ""}`}>
        {story.hero.map((h) => (
          <figure key={h.desktop.src}>
            <Img shot={h.desktop} tt={tt} eager />
            <figcaption><strong>{pick(h.name, tt)}</strong><a href={h.url} target="_blank" rel="noopener">{h.url.replace("https://", "").replace(/\/$/, "")}</a></figcaption>
          </figure>
        ))}
      </div>

      <div className="site-container">
        <dl className="cst-facts">{story.facts.map((f) => <div key={f.label.en}><dt>{pick(f.label, tt)}</dt><dd>{pick(f.value, tt)}</dd></div>)}</dl>
      </div>

      <section className="home-section"><div className="site-container cst-problem">
        <h2>{pick(story.problem.heading, tt)}</h2>
        <div>{story.problem.body.map((p) => <p key={p.en}>{pick(p, tt)}</p>)}</div>
      </div></section>

      {story.work.map((w) => (
        <section key={w.heading.en} className={`cst-work${w.phones ? " has-phones" : ""}${!w.phones && !w.desktop ? " is-text" : ""}`}><div className="site-container">
          <div className="cst-copy">
            <h2>{pick(w.heading, tt)}</h2>
            <p>{pick(w.body, tt)}</p>
            {w.points && <ul>{w.points.map((p) => <li key={p.en}>{pick(p, tt)}</li>)}</ul>}
          </div>
          {w.phones && <div className="cst-phones">{w.phones.map((s) => <Img key={s.src} shot={s} tt={tt} />)}</div>}
          {w.desktop && <div className="cst-shot"><Img shot={w.desktop} tt={tt} /></div>}
        </div></section>
      ))}

      {story.engine && (
        <section className="cst-results cst-engine site-dark"><div className="site-container">
          <div>
            <h2>{pick(story.engine.heading, tt)}</h2>
            <p>{pick(story.engine.body, tt)}</p>
            <p><a href={tt(story.engine.link.href, story.engine.link.hrefZh)} target="_blank" rel="noopener">{pick(story.engine.link.label, tt)}</a></p>
          </div>
          <ol>{story.engine.steps.map((x) => <li key={x.title.en}><strong>{pick(x.title, tt)}</strong><span>{pick(x.body, tt)}</span></li>)}</ol>
          <div className="cst-engine-stats">
            <h3>{pick(story.engine.statsLabel, tt)}</h3>
            <dl>{story.engine.stats.map((x) => <div key={x.label.en}><dt>{x.value}</dt><dd>{pick(x.label, tt)}</dd></div>)}</dl>
            <small>{pick(story.engine.note, tt)}</small>
          </div>
        </div></section>
      )}

      {story.results && (
        <section className="cst-results site-dark"><div className="site-container">
          <div>
            <h2>{pick(story.results.heading, tt)}</h2>
            <p>{pick(story.results.body, tt)}</p>
          </div>
          <figure>
            <figcaption>{pick(story.results.label, tt)}</figcaption>
            <ol>{story.results.bars.map((b) => <li key={b.label.en}><span>{pick(b.label, tt)}</span><i style={{ width: `${(b.value / Math.max(...story.results!.bars.map((x) => x.value))) * 100}%` }} /><strong>{b.value}</strong></li>)}</ol>
            <small>{pick(story.results.note, tt)}</small>
          </figure>
          <dl>{story.results.extra.map((e) => <div key={e.label.en}><dt>{pick(e.value, tt)}</dt><dd>{pick(e.label, tt)}</dd></div>)}</dl>
        </div></section>
      )}

      {story.next && (
        <>
          <section className="cst-next site-dark"><div className="site-container">
            <div className="cst-next-intro"><h2>{pick(story.next.heading, tt)}</h2><p>{pick(story.next.body, tt)}</p></div>
            <div className="cst-next-row">
              <div className="cst-copy">
                <span className="cst-tag">{pick(story.next.phone.tag, tt)}</span>
                <h3>{pick(story.next.phone.heading, tt)}</h3>
                <p>{pick(story.next.phone.body, tt)}</p>
                <ul>{story.next.phone.points.map((p) => <li key={p.en}>{pick(p, tt)}</li>)}</ul>
              </div>
              <figure className="cst-call">
                <figcaption>{pick(story.next.phone.callLabel, tt)}</figcaption>
                <ol>{story.next.phone.call.map((c) => <li key={c.text.en} className={`is-${c.who}`}><small>{c.who === "ai" ? tt("AI receptionist", "AI 接待員") : tt("Caller", "來電者")}</small>{pick(c.text, tt)}</li>)}</ol>
              </figure>
            </div>
          </div></section>
          <section className="cst-work cst-desk"><div className="site-container">
            <div className="cst-copy">
              <span className="cst-tag">{pick(story.next.desk.tag, tt)}</span>
              <h3>{pick(story.next.desk.heading, tt)}</h3>
              <p>{pick(story.next.desk.body, tt)}</p>
              <ul>{story.next.desk.points.map((p) => <li key={p.en}>{pick(p, tt)}</li>)}</ul>
            </div>
            <figure className="cst-shot"><Img shot={story.next.desk.shot} tt={tt} /><figcaption>{pick(story.next.desk.caption, tt)}</figcaption></figure>
          </div></section>
        </>
      )}

      {story.product && (
        <section className="cst-product site-dark"><div className="site-container">
          <div>
            <p className="cst-product-name"><img src={story.product.icon} width={56} height={56} alt="" loading="lazy" /><span><strong>{pick(story.product.name, tt)}</strong>{pick(story.product.tag, tt)}</span></p>
            <h2>{pick(story.product.heading, tt)}</h2>
            <p>{pick(story.product.body, tt)}</p>
            <ul>{story.product.points.map((p) => <li key={p.en}>{pick(p, tt)}</li>)}</ul>
            <a href={story.product.link.href} target="_blank" rel="noopener">{pick(story.product.link.label, tt)}</a>
          </div>
          <Img shot={story.product.shot} tt={tt} />
        </div></section>
      )}

      <section className="cst-now"><div className="site-container">
        <h2>{pick(story.now.heading, tt)}</h2>
        <dl>{story.now.items.map((i) => <div key={i.label.en}><dt>{pick(i.value, tt)}</dt><dd>{pick(i.label, tt)}</dd></div>)}</dl>
      </div></section>

      {story.quote && (
        <section className="cst-quote"><div className="site-container">
          <blockquote>{tt("“", "「")}{pick(story.quote.text, tt)}{tt("”", "」")}</blockquote>
          <p><strong>{story.quote.name}</strong><br />{pick(story.quote.role, tt)}</p>
        </div></section>
      )}

      <section className="cst-faq"><div className="site-container">
        <h2>{tt("Common questions", "常見問題")}</h2>
        <div>
          {story.faq.map((f, i) => <details key={f.q.en} open={i === 0}><summary>{pick(f.q, tt)}</summary><p>{pick(f.a, tt)}</p></details>)}
          <p className="cst-links">{story.links.map((l) => <Link key={l.to} to={l.to} className="svx-link">{pick(l.label, tt)}</Link>)}</p>
        </div>
      </div></section>
      <SiteFinalCTA />
    </div>
  );
}
