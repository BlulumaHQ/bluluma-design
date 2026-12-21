import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { LangProvider } from "@/lib/i18n";
import { variantFromPath, variantPrefix } from "@/lib/locale";
import LocaleHead from "./components/LocaleHead";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Work from "./pages/Work";
import { CaseStudyList, CaseStudyDetail } from "./pages/CaseStudies";
import { IndustriesList, IndustryDetail } from "./pages/Industries";
import Solutions from "./pages/Solutions";
import Process from "./pages/Process";
import Pricing from "./pages/Pricing";
import Agency from "./pages/Agency";
import Insights from "./pages/Insights";
import InsightDetail from "./pages/InsightDetail";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Start from "./pages/Start";
import Consultation from "./pages/Consultation";
import Branding from "./pages/Branding";
import BrandingDetail from "./pages/BrandingDetail";
import ThankYou from "./pages/ThankYou";
import { Terms, Privacy } from "./pages/Legal";
import Install from "./pages/Install";
import RealtorKit from "./pages/RealtorKit";
import RealtorKitUnsubscribe from "./pages/RealtorKitUnsubscribe";
import NotFound from "./pages/NotFound";
import Realtor from "./pages/Realtor";
import Dentist from "./pages/Dentist";
import Presale from "./pages/Presale";
import PortfolioDetail from "./pages/PortfolioDetail";
import PageLoader from "./components/PageLoader";
import { portfolioCategoryRedirects } from "./lib/portfolioRedirects";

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
        <Route path="/start" element={<Start />} />
        <Route path="/contact" element={<Navigate to="/proposal" replace />} />
        <Route path="/proposal" element={<Start />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/install" element={<Install />} />
        <Route path="/realtor-kit" element={<RealtorKit />} />
        <Route path="/realtor-kit/unsubscribe" element={<RealtorKitUnsubscribe />} />
      </Route>
      <Route path="/real-estate" element={<Realtor />} />
      <Route path="/presale" element={<Presale />} />
      <Route path="/healthcare" element={<Dentist />} />
      {/* Permanent redirects from old industry URLs */}
      <Route path="/realtor" element={<Navigate to="/real-estate" replace />} />
      <Route path="/dentist" element={<Navigate to="/healthcare" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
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
