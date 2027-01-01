import { useLang } from "@/lib/i18n";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUp, Mail } from "lucide-react";

const HIDE_ON = ["/proposal", "/consultation", "/start", "/contact", "/thank-you"];

const MobileStickyCTA = () => {
  const { t } = useLang();
  const { pathname } = useLocation();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 1600);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hideBar = HIDE_ON.some((p) => pathname.startsWith(p));
  // The healthcare page runs the free homepage concept offer (Nov 2026 dental ad).
  const freeConcept = /^(\/zh)?\/healthcare\/?$/.test(pathname);

  return (
    <>
      {/* Floating action — only appears after scroll, sits well below hero */}
      <div
        className={`md:hidden fixed right-4 z-40 flex flex-col gap-2 transition-opacity duration-300 ${
          showTop ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        style={{ bottom: "calc(80px + env(safe-area-inset-bottom, 0px))" }}
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="mobile-cta-fab"
        >
          <ArrowUp size={16} strokeWidth={1.6} />
        </button>
      </div>

      {/* Spacer so the fixed bar never covers the end of the footer */}
      {!hideBar && <div className="md:hidden" aria-hidden="true" style={{ height: "calc(72px + env(safe-area-inset-bottom, 0px))" }} />}

      {/* Bottom sticky CTA bar (mobile + tablet) */}
      {!hideBar && (
        <div
          className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-background/95 backdrop-blur border-t border-border"
          style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
        >
          <div className="flex items-stretch gap-2 px-3 py-2.5">
            <a
              href="mailto:support@bluluma.com"
              className="flex-1 inline-flex items-center justify-center gap-2 h-12 rounded-full border border-border text-sm font-semibold text-foreground active:scale-[0.98] transition-transform"
            >
              <Mail size={16} strokeWidth={1.7} />
              {t("site.sticky.contact")}
            </a>
            {freeConcept ? (
              <a
                href="#free-concept"
                className="flex-[1.4] inline-flex items-center justify-center h-12 rounded-full cta-solid text-sm font-semibold active:scale-[0.98] transition-transform"
              >
                {t("fc.cta")}
              </a>
            ) : (
              <Link
                to="/consultation"
                className="flex-[1.4] inline-flex items-center justify-center h-12 rounded-full cta-solid text-sm font-semibold active:scale-[0.98] transition-transform"
              >
                {t("nav.consult")}
              </Link>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default MobileStickyCTA;
