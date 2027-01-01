// Build-time pre-render entry (used by scripts/prerenderPlugin.ts, never shipped to the browser).
// Renders a route to static HTML so crawlers and AI search see the page's real text.
// The browser app still mounts with createRoot and replaces this markup.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LangProvider, translations } from "@/lib/i18n";
import { industries } from "@/pages/Industries";
import { caseStudyProjects } from "@/lib/portfolio-system";
import { caseStories } from "@/lib/caseStories";
import { localizeProject } from "@/lib/projectsZh";
import { localizePath, variantPrefix, type Variant } from "@/lib/locale";
import { AppContent } from "./App";
import { preloadAllPages } from "./lib/lazyPage";

/** Load every page chunk first: renderToString cannot wait for a suspended page. */
export const ready = () => preloadAllPages();

export function render(path: string, variant: Variant): string {
  const client = new QueryClient({ defaultOptions: { queries: { enabled: false, retry: false } } });
  return renderToString(
    <QueryClientProvider client={client}>
      <LangProvider initialVariant={variant}>
        <TooltipProvider>
          <StaticRouter location={localizePath(path, variant)} basename={variantPrefix(variant) || undefined}>
            <AppContent />
          </StaticRouter>
        </TooltipProvider>
      </LangProvider>
    </QueryClientProvider>,
  );
}

type Meta = { title: string; description: string };

/**
 * Real pages under dynamic routes that seoRoutes does not list, so each gets its own HTML file.
 * Titles for /insights/<industry> and case studies match the useDocumentMeta calls in those pages.
 */
export function detailPages(): { path: string; en: Meta; zh: Meta }[] {
  return [
    {
      path: "/insights/realtor",
      en: { title: "Realtor Insights | Bluluma", description: "Practical website, branding, and digital strategy insights for realtors." },
      zh: { title: "房仲文章｜Bluluma", description: "給房仲的網站、品牌與數位策略實用觀點。" },
    },
    {
      path: "/insights/dentist",
      en: { title: "Dentist Insights | Bluluma", description: "Practical website, branding, and digital strategy insights for dentists." },
      zh: { title: "牙醫診所文章｜Bluluma", description: "給牙醫診所的網站、品牌與數位策略實用觀點。" },
    },
    ...industries.map((i) => ({
      path: `/industries/${i.slug}`,
      en: { title: `${translations[i.nameKey].en} | Bluluma`, description: translations[i.descKey].en },
      zh: { title: `${translations[i.nameKey].zh}｜Bluluma`, description: translations[i.descKey].zh },
    })),
    ...caseStudyProjects.map((p) => {
      const z = localizeProject(p, "zh");
      const story = caseStories[p.slug];
      if (story) {
        return {
          path: `/case-studies/${p.slug}`,
          en: { title: story.metaTitle.en, description: story.metaDescription.en },
          zh: { title: story.metaTitle.zh, description: story.metaDescription.zh },
        };
      }
      return {
        path: `/case-studies/${p.slug}`,
        en: { title: `${p.name} Case Study | Bluluma`, description: p.summary || p.description },
        zh: { title: `${z.name} 案例研究｜Bluluma`, description: z.summary || z.description },
      };
    }),
  ];
}
