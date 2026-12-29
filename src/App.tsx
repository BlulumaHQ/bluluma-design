import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { Suspense, useEffect } from "react";
import { LangProvider } from "@/lib/i18n";
import { variantFromPath, variantPrefix } from "@/lib/locale";
import LocaleHead from "./components/LocaleHead";
import Layout from "./components/Layout";
import { lazyPage, preloadRoute } from "./lib/lazyPage";
import PageLoader from "./components/PageLoader";
import { portfolioCategoryRedirects } from "./lib/portfolioRedirects";

const Home = lazyPage(["/"], () => import("./pages/Home").then((m) => m.default));
const Work = lazyPage(["/portfolio", "/portfolio/page/:page", "/portfolio/:category/page/:page", "/work"], () => import("./pages/Work").then((m) => m.default));
const PortfolioDetail = lazyPage(["/portfolio/:category", "/portfolio/:category/:slug"], () => import("./pages/PortfolioDetail").then((m) => m.default));
const CaseStudyList = lazyPage(["/case-studies", "/case-study"], () => import("./pages/CaseStudies").then((m) => m.CaseStudyList));
const CaseStudyDetail = lazyPage(["/case-studies/:slug", "/case-study/:slug"], () => import("./pages/CaseStudies").then((m) => m.CaseStudyDetail));
const IndustriesList = lazyPage(["/industries"], () => import("./pages/Industries").then((m) => m.IndustriesList));
const IndustryDetail = lazyPage(["/industries/:slug"], () => import("./pages/Industries").then((m) => m.IndustryDetail));
const Solutions = lazyPage(["/solutions"], () => import("./pages/Solutions").then((m) => m.default));
const Process = lazyPage(["/process"], () => import("./pages/Process").then((m) => m.default));
const Pricing = lazyPage(["/pricing"], () => import("./pages/Pricing").then((m) => m.default));
const Agency = lazyPage(["/agency"], () => import("./pages/Agency").then((m) => m.default));
const Insights = lazyPage(["/insights", "/insights/industry/:industry", "/insights/realtor", "/insights/dentist"], () => import("./pages/Insights").then((m) => m.default));
const InsightDetail = lazyPage(["/insights/:slug"], () => import("./pages/InsightDetail").then((m) => m.default));
const Services = lazyPage(["/services"], () => import("./pages/Services").then((m) => m.default));
const ServiceDetail = lazyPage(["/services/:slug"], () => import("./pages/ServiceDetail").then((m) => m.default));
const Start = lazyPage(["/start", "/proposal", "/contact"], () => import("./pages/Start").then((m) => m.default));
const Consultation = lazyPage(["/consultation"], () => import("./pages/Consultation").then((m) => m.default));
const Branding = lazyPage(["/branding"], () => import("./pages/Branding").then((m) => m.default));
const BrandingDetail = lazyPage(["/branding/:slug"], () => import("./pages/BrandingDetail").then((m) => m.default));
const Apps = lazyPage(["/apps"], () => import("./pages/Apps").then((m) => m.default));
const AppDetail = lazyPage(["/apps/:slug"], () => import("./pages/AppDetail").then((m) => m.default));
const ThankYou = lazyPage(["/thank-you"], () => import("./pages/ThankYou").then((m) => m.default));
const Terms = lazyPage(["/terms"], () => import("./pages/Legal").then((m) => m.Terms));
const Privacy = lazyPage(["/privacy"], () => import("./pages/Legal").then((m) => m.Privacy));
const Install = lazyPage(["/install"], () => import("./pages/Install").then((m) => m.default));
const Realtor = lazyPage(["/real-estate", "/realtor"], () => import("./pages/Realtor").then((m) => m.default));
const Dentist = lazyPage(["/healthcare", "/dentist"], () => import("./pages/Dentist").then((m) => m.default));
const Presale = lazyPage(["/presale"], () => import("./pages/Presale").then((m) => m.default));
const Accounting = lazyPage(["/accounting"], () => import("./pages/Accounting").then((m) => m.default));
const NotFound = lazyPage(["*"], () => import("./pages/NotFound").then((m) => m.default));

/** Load a page's chunk as soon as the visitor points at or touches its link, so the click feels instant. */
const PrefetchLinks = () => {
  useEffect(() => {
    const warm = (e: Event) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (a && a.origin === window.location.origin) preloadRoute(a.pathname).catch(() => {});
    };
    const opts = { passive: true } as const;
    document.addEventListener("pointerover", warm, opts);
    document.addEventListener("touchstart", warm, opts);
    document.addEventListener("focusin", warm);
    return () => {
      document.removeEventListener("pointerover", warm);
      document.removeEventListener("touchstart", warm);
      document.removeEventListener("focusin", warm);
    };
  }, []);
  return null;
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

/** Route tree shared by the browser app and the build-time pre-render (src/entry-server.tsx). */
export const AppContent = () => (
  <>
    <ScrollToTop />
    <PrefetchLinks />
    <Suspense fallback={<div className="min-h-screen" />}>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Work />} />
        {Object.entries(portfolioCategoryRedirects).map(([oldSlug, canonicalSlug]) => (
          <Route key={oldSlug} path={`/portfolio/${oldSlug}`} element={<Navigate to={`/portfolio/${canonicalSlug}`} replace />} />
        ))}
        <Route path="/portfolio/page/:page" element={<Work />} />
        <Route path="/portfolio/:category/page/:page" element={<Work />} />
        <Route path="/portfolio/:category/:slug" element={<PortfolioDetail />} />
        <Route path="/portfolio/:category" element={<PortfolioDetail />} />
        <Route path="/work" element={<Work />} />
        <Route path="/case-study" element={<CaseStudyList />} />
        <Route path="/case-study/:slug" element={<CaseStudyDetail />} />
        <Route path="/case-studies" element={<CaseStudyList />} />
        <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />
        <Route path="/industries" element={<IndustriesList />} />
        <Route path="/industries/:slug" element={<IndustryDetail />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/process" element={<Process />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/digital-marketing" element={<Navigate to="/services/ads-lead-funnels" replace />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/agency" element={<Agency />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/insights/industry/:industry" element={<Insights />} />
        <Route path="/insights/realtor" element={<Insights />} />
        <Route path="/insights/dentist" element={<Insights />} />
        <Route path="/insights/:slug" element={<InsightDetail />} />
        <Route path="/consultation" element={<Consultation />} />
        <Route path="/branding" element={<Branding />} />
        <Route path="/branding/:slug" element={<BrandingDetail />} />
        <Route path="/apps" element={<Apps />} />
        <Route path="/apps/:slug" element={<AppDetail />} />
        <Route path="/start" element={<Start />} />
        <Route path="/contact" element={<Navigate to="/proposal" replace />} />
        <Route path="/proposal" element={<Start />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/install" element={<Install />} />
      </Route>
      <Route path="/real-estate" element={<Realtor />} />
      <Route path="/presale" element={<Presale />} />
      <Route path="/healthcare" element={<Dentist />} />
      <Route path="/accounting" element={<Accounting />} />
      {/* Permanent redirects from old industry URLs */}
      <Route path="/realtor" element={<Navigate to="/real-estate" replace />} />
      <Route path="/dentist" element={<Navigate to="/healthcare" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    </Suspense>
    <LocaleHead />
  </>
);

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LangProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <PageLoader />
        <BrowserRouter basename={typeof window !== "undefined" ? variantPrefix(variantFromPath(window.location.pathname)) || undefined : undefined}>
          <AppContent />
        </BrowserRouter>
      </TooltipProvider>
    </LangProvider>
  </QueryClientProvider>
);

export default App;
