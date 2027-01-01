import SiteFinalCTA from "@/components/SiteFinalCTA";
import { LightHero } from "@/components/InnerParts";
import { Link, useParams } from "react-router-dom";
import { useLang } from "@/lib/i18n";
import { useDocumentMeta } from "@/lib/useDocumentMeta";
import { caseStudyProjects, getProjectImage, projectCmsSlug } from "@/lib/portfolio-system";
import { useProjectShot } from "@/lib/portfolioFeed";
import type { Project } from "@/lib/projects";
import CaseStoryPage from "@/components/CaseStoryPage";
import { caseStories } from "@/lib/caseStories";
import { INDUSTRY_ZH, localizeProject } from "@/lib/projectsZh";

const ProjectShot = ({ project, alt }: { project: Project; alt: string }) => (
  <img src={useProjectShot(projectCmsSlug[project.slug], getProjectImage(project))} alt={alt} loading="lazy" />
);

const CaseStudyList = () => {
  const { lang, t } = useLang();
  const tt = (en: string, zh: string) => (lang === "zh" ? zh : en);

  return (
    <div className="home-page industry-theme in-page">
      <LightHero title={t("nav.case-studies")} sub={tt("What each business was dealing with, what we changed, and what the new site does for them.", "每家公司原本卡在哪裡、我們改了什麼、新網站現在幫他們做到什麼。")} />
      <section className="in-cases"><div className="site-container">
        {caseStudyProjects.map((raw) => localizeProject(raw, lang)).map((project) => (
          <article key={project.slug}>
            <Link to={`/case-studies/${project.slug}`} className="in-case-shot" tabIndex={-1} aria-hidden="true"><ProjectShot project={project} alt="" /></Link>
            <div>
              <h2><Link to={`/case-studies/${project.slug}`}>{project.name}</Link></h2>
              <small>{lang === "zh" ? INDUSTRY_ZH[project.industry] ?? project.industry : project.industry}</small>
              <dl>
                <dt>{tt("Before", "原本")}</dt><dd>{project.challenge}</dd>
                <dt>{tt("What we changed", "我們改了")}</dt><dd>{project.strategy}</dd>
              </dl>
              <Link to={`/case-studies/${project.slug}`} className="svx-link">{t("cta.read-case-study")}</Link>
            </div>
          </article>
        ))}
      </div></section>
      <SiteFinalCTA />
    </div>
  );
};

const CaseStudyDetail = () => {
  const { slug } = useParams();
  const { lang } = useLang();
  const tt = (en: string, zh: string) => (lang === "zh" ? zh : en);
  const found = caseStudyProjects.find((item) => item.slug === slug);
  const project = found ? localizeProject(found, lang) : undefined;

  const story = found ? caseStories[found.slug] : undefined;

  useDocumentMeta({
    title: story
      ? tt(story.metaTitle.en, story.metaTitle.zh)
      : project
        ? tt(`${project.name} Case Study | Bluluma`, `${project.name} 案例研究｜Bluluma`)
        : tt("Case study not found | Bluluma", "找不到案例研究｜Bluluma"),
    description: story ? tt(story.metaDescription.en, story.metaDescription.zh) : project ? project.summary || project.description : "",
  });

  if (!project) {
    return (
      <div className="section-container section-padding text-center">
        <h1 className="text-2xl font-bold">{tt("Case study not found", "找不到案例研究")}</h1>
        <Link to="/case-studies" className="mt-4 inline-block text-primary">{tt("Back to Case Studies", "返回案例研究")}</Link>
      </div>
    );
  }

  if (story) return <CaseStoryPage story={story} industry={lang === "zh" ? INDUSTRY_ZH[project.industry] ?? project.industry : project.industry} tt={tt} />;

  return (
    <div className="home-page industry-theme in-page">
      <LightHero title={project.name} sub={project.summary || project.description} crumb={<p className="in-crumb"><Link to="/case-studies">{tt("Case Studies", "案例研究")}</Link> / {lang === "zh" ? INDUSTRY_ZH[project.industry] ?? project.industry : project.industry}</p>} />
      <div className="site-container in-case-main"><div tabIndex={0} role="region" aria-label={tt("Scrollable website preview", "可滾動網站預覽")}><ProjectShot project={project} alt={tt(`${project.name} website designed by Bluluma`, `Bluluma 設計的 ${project.name} 網站`)} /></div></div>
      <section className="home-section"><div className="site-container in-story">
        <div><h2>{tt("Before", "原本的狀況")}</h2><p>{project.challenge}</p></div>
        <div><h2>{tt("What we changed", "我們改了什麼")}</h2><p>{project.strategy}</p></div>
        <div><h2>{tt("What it does now", "現在的網站")}</h2><p>{project.outcome}</p>{project.summary && project.description !== project.summary && <p>{project.description}</p>}</div>
      </div></section>
      <SiteFinalCTA />
    </div>
  );
};

export { CaseStudyList, CaseStudyDetail };
