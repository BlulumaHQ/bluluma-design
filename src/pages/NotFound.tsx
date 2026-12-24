import { IndexList, LightHero } from "@/components/InnerParts";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useLang } from "@/lib/i18n";

const NotFound = () => {
  const location = useLocation();
  const { lang } = useLang();
  const tt = (en: string, zh: string) => (lang === "zh" ? zh : en);

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="home-page industry-theme in-page">
      <LightHero title={tt("This page isn't here.", "這一頁不在了。")} sub={tt("It may have moved. These are the pages most people look for.", "可能搬家了。大家最常找的是這幾頁。")} />
      <section className="svx-grow in-404"><IndexList items={[
        { to: "/services", title: tt("Services", "服務"), body: tt("What we can take off your plate", "我們能幫你接手什麼") },
        { to: "/portfolio", title: tt("Work", "作品"), body: tt("Websites we have designed", "我們設計過的網站") },
        { to: "/consultation", title: tt("Talk to Sony", "找 Sony 聊聊"), body: tt("A free 30-minute call", "免費 30 分鐘諮詢") },
      ]} /></section>
    </div>
  );
};

export default NotFound;
