import { Fragment, type ReactNode } from "react";
import { useParams, Link } from "react-router-dom";
import { getArticleBySlug, localizeArticle } from "@/lib/articles";
import { zhLabel } from "@/lib/articlesZh";
import { useLang } from "@/lib/i18n";
import { useDocumentMeta } from "@/lib/useDocumentMeta";
import { FinalBand, LightHero } from "@/components/InnerParts";
import { insightImages, insightInlineImages } from "@/pages/insightImages";

const formatDate = (iso: string, lang: "en" | "zh" = "en") =>
  new Date(iso).toLocaleDateString(lang === "zh" ? "zh-TW" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

/** Article text may carry internal links written as [anchor text](/path) and **bold** text. */
const withLinks = (text: string): ReactNode[] =>
  text.split(/(\[[^\]]+\]\(\/[^)\s]*\)|\*\*[^*]+\*\*)/).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const m = part.match(/^\[([^\]]+)\]\((\/[^)\s]*)\)$/);
    return m ? <Link key={i} to={m[2]} className="text-primary underline underline-offset-4">{m[1]}</Link> : part;
  });

const InsightDetail = () => {
  const { slug } = useParams();
  const { lang } = useLang();
  const zh = lang === "zh";
  const tx = (en: string, z: string) => (zh ? z : en);
  const L = (s: string) => (zh ? zhLabel(s) : s);
  const found = slug ? getArticleBySlug(slug) : undefined;
  const article = found ? localizeArticle(found, lang) : undefined;

  useDocumentMeta({
    title: article ? article.seoTitle : tx("Insight not found | Bluluma", "找不到文章｜Bluluma"),
    description: article ? article.metaDescription : "",
  });

  if (!article) {
    return (
      <div className="section-container section-padding">
        <h1 className="text-2xl font-bold">{tx("Insight not found", "找不到這篇文章")}</h1>
        <Link to="/insights" className="text-primary mt-4 inline-block text-sm">
          {tx("← Back to Insights", "← 回到文章列表")}
        </Link>
      </div>
    );
  }

  if (zh && article.enOnly) {
    return (
      <div className="section-container section-padding">
        <h1 className="text-2xl font-bold">這篇文章的中文版還在準備</h1>
        <a href={`/insights/${article.slug}`} className="text-primary mt-4 inline-block text-sm">先看英文版 →</a>
      </div>
    );
  }

  const heroImage = insightImages[article.slug] ?? article.featuredImage;
  const inlineImages = insightInlineImages[article.slug] || [];
  const paragraphs = article.content.split(/\n{2,}/).filter(Boolean);

  const isRealtor = article.industry === "Realtor";
  const isDentist = article.industry === "Dentist";

  // Section titles are stored as short lines without closing punctuation.
  const isHeading = (p: string, i: number) => p.length < 80 && !p.includes("\n") && !p.startsWith("-") && !/[.。:：?？!！,，]$/.test(p) && i < paragraphs.length - 1;
  const cta = isRealtor
    ? { title: tx("Need a better real estate website?", "需要更好的房地產網站嗎？"), body: tx("A site built to turn visitors into buyers and sellers, with follow-up behind it.", "打造能把訪客變成買方與賣方的網站，後續跟進也一起做好。"), to: "/real-estate", label: tx("See the realtor plan", "看房仲方案") }
    : isDentist
      ? { title: tx("Need a better clinic website?", "需要更好的診所網站嗎？"), body: tx("A site built to bring in new patients and earn trust from the first visit.", "為吸引新病患而打造，從第一次造訪就建立信任。"), to: "/healthcare", label: tx("See the clinic plan", "看診所方案") }
      : { title: tx("Planning a website refresh?", "正在規劃網站改版嗎？"), body: tx("We can help you decide whether it needs a redesign or a smaller fix.", "我們可以幫你判斷要重新設計，還是小幅調整就好。"), to: "/proposal", label: tx("Request a Quote", "索取報價") };

  return (
    <div className="home-page industry-theme in-page">
      <LightHero title={article.heroTitle ?? article.title} sub={article.excerpt} crumb={<p className="in-crumb"><Link to="/insights">{tx("Insights", "文章")}</Link> / {L(article.category)} / {formatDate(article.date, lang)}</p>} />
      <article className="site-container in-article">
        {article.video && (
          <figure className="in-article-film">
            <video controls playsInline preload="none" poster={`${article.video.src}-poster.webp`} width={1080} height={1920} aria-label={article.video.label}>
              <source src={`${article.video.src}-1080.mp4`} type="video/mp4" media="(min-width: 768px)" />
              <source src={`${article.video.src}-720.mp4`} type="video/mp4" />
            </video>
            <figcaption>{article.video.note}</figcaption>
          </figure>
        )}
        {heroImage && !article.video && <img className="in-article-top" src={heroImage} alt={article.imageAlt?.[lang] ?? ""} width={1600} height={1200} />}
        <div className="in-article-body">
          {paragraphs.map((p, i) => {
            const trimmed = p.trim();
            const lines = trimmed.split("\n");
            const pic = inlineImages[i] && i < paragraphs.length - 1 && i > 0 && i % 3 === 0 ? inlineImages[i % inlineImages.length] : null;
            return (
              <Fragment key={i}>
                {lines.every((l) => l.trim().startsWith("-"))
                  ? <ul>{lines.map((l, j) => <li key={j}>{withLinks(l.trim().replace(/^-\s*/, ""))}</li>)}</ul>
                  : lines.every((l) => /^\d+\. /.test(l.trim()))
                    ? <ol>{lines.map((l, j) => <li key={j}>{withLinks(l.trim().replace(/^\d+\.\s*/, ""))}</li>)}</ol>
                  : isHeading(trimmed, i) ? <h2>{trimmed}</h2> : <p>{withLinks(trimmed)}</p>}
                {pic && <img src={pic} alt="" loading="lazy" />}
              </Fragment>
            );
          })}
          {article.faq && article.faq.length > 0 && (
            <section id="faq">
              <h2>{tx("Frequently asked questions", "常見問題")}</h2>
              <div className="divide-y divide-border border-y border-border">
                {article.faq.map((f) => (
                  <details key={f.q} className="group py-5">
                    <summary className="cursor-pointer list-none flex justify-between gap-4 font-semibold text-foreground">
                      {f.q}
                      <span className="text-primary transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <p className="mt-3 text-muted-foreground leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
      {/* Site paths go through the router so /zh and /zh-cn keep their language. */}
      <FinalBand {...(article.cta ? { ...article.cta, to: article.cta.href.startsWith("/") ? article.cta.href : undefined } : cta)} />
    </div>
  );
};

export default InsightDetail;
