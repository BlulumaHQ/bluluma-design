import SiteFinalCTA from "@/components/SiteFinalCTA";
import { Button } from "@/components/ui/button";
import { PhotoHero } from "@/components/InnerParts";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useLang } from "@/lib/i18n";
import { useDocumentMeta } from "@/lib/useDocumentMeta";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

const ThankYou = () => {
  const { lang } = useLang();
  const tt = (en: string, zh: string) => (lang === "zh" ? zh : en);
  useDocumentMeta({ title: tt("Thank You | Bluluma", "謝謝你｜Bluluma"), description: "" });
  useEffect(() => {
    // TODO: Replace with real Meta Pixel ID once available
    if (window.fbq) {
      window.fbq('track', 'Lead');
    }
    // TODO: Replace 'AW-XXXXXXXX/XXXXXXXX' with real Google Ads Conversion ID/Label
    if (window.gtag) {
      window.gtag('event', 'conversion', {
        'send_to': 'AW-XXXXXXXX/XXXXXXXX',
      });
    }
    // TODO: Add GA4 event tracking when GA4 property is configured
  }, []);

  return (
    <div className="home-page industry-theme ait-page in-page">
      <PhotoHero photo={{ src: "/images/home/business-owner-weekend-with-kids-seawall.webp", w: 1536, h: 1024, pos: "42% 45%", alt: tt("A business owner walking the seawall with two kids", "老闆帶著兩個孩子在海堤散步") }}
        title={tt("Got it.", "收到了。")} accent={tt("Thank you.", "謝謝你。")}>
        <p>{tt("We reply within 1 business day. If it is urgent, email", "我們會在 1 個工作天內回覆。急件請直接寄到")}{" "}<a href="mailto:support@bluluma.com" className="underline">support@bluluma.com</a></p>
        <Button asChild variant="siteLight"><Link to="/">{tt("Back to Home", "回到首頁")}</Link></Button>
      </PhotoHero>
      <SiteFinalCTA afterSubmit />
    </div>
  );
};

export default ThankYou;
