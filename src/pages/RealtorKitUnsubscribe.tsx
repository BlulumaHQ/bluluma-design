import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import { useDocumentMeta } from "@/lib/useDocumentMeta";
import { REALTOR_KIT } from "@/lib/realtorKit";

const COPY = {
  title: { en: "Unsubscribe | Bluluma", zh: "取消訂閱｜Bluluma" },
  h1: { en: "Unsubscribe", zh: "取消訂閱" },
  ask: { en: "Stop receiving follow-up emails from Bluluma at this address?", zh: "要停止寄送 Bluluma 的後續 email 到這個信箱嗎？" },
  button: { en: "Unsubscribe me", zh: "確認取消訂閱" },
  sending: { en: "Working...", zh: "處理中…" },
  done: { en: "You are unsubscribed. We will not send you any more follow-up emails.", zh: "已取消訂閱，之後不會再寄後續 email 給你。" },
  missing: { en: "This link is missing its code or is not valid. Write to us and we will remove you:", zh: "這個連結不完整或無效。請寫信給我們，我們會幫你取消：" },
  failed: { en: "That did not go through. Please write to us and we will remove you:", zh: "這次沒有成功。請寫信給我們，我們會幫你取消：" },
};

const RealtorKitUnsubscribe = () => {
  const { lang } = useLang();
  const tx = (b: { en: string; zh: string }) => (lang === "zh" ? b.zh : b.en);
  useDocumentMeta({ title: tx(COPY.title), description: tx(COPY.ask) });

  // The token sits after # so it is not sent to the server or in referrers.
  const [token] = useState(() => new URLSearchParams(window.location.hash.slice(1)).get("token") ?? "");
  const [phase, setPhase] = useState<"ask" | "sending" | "done" | "missing" | "failed">(token ? "ask" : "missing");

  const unsubscribe = async () => {
    setPhase("sending");
    try {
      const res = await fetch("/.netlify/functions/realtor-kit-unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = await res.json().catch(() => null);
      setPhase(res.ok && data?.ok ? "done" : data?.error === "invalid_token" ? "missing" : "failed");
    } catch {
      setPhase("failed");
    }
  };

  return (
    <div className="site-page site-page-realtor-kit">
      <section>
        <div className="section-container section-padding max-w-2xl" style={{ paddingTop: 120 }}>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-5">{tx(COPY.h1)}</h1>
          <div role="status" className="text-lg leading-relaxed">
            {(phase === "ask" || phase === "sending") && (
              <>
                <p>{tx(COPY.ask)}</p>
                <Button type="button" onClick={unsubscribe} disabled={phase === "sending"} className="mt-6 min-h-[48px]">
                  {phase === "sending" ? tx(COPY.sending) : tx(COPY.button)}
                </Button>
              </>
            )}
            {phase === "done" && <p>{tx(COPY.done)}</p>}
            {(phase === "missing" || phase === "failed") && (
              <p>
                {tx(COPY[phase])}{" "}
                <a className="underline break-all" href={`mailto:${REALTOR_KIT.contactEmail}?subject=unsubscribe`}>{REALTOR_KIT.contactEmail}</a>
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default RealtorKitUnsubscribe;
