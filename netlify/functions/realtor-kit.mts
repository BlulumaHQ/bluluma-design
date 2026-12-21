// Netlify Function (v2): /realtor-kit form. Records the lead and consent, then sends the kit
// only when sending is switched on (see netlify/lib/realtorKitEmail.ts).
// Deliberately separate from contact.mts: that one forwards to n8n, which auto-replies by email.
import { REALTOR_KIT } from "../../src/lib/realtorKit";
import { json, leads, storageError, type Lead } from "../lib/realtorKitStore";
import { sendKit } from "../lib/realtorKitEmail";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_FILL_MS = 3000;
const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1000;

export default async (req: Request) => {
  if (req.method !== "POST") return json(405, { ok: false });
  let fd: FormData;
  try {
    fd = await req.formData();
  } catch {
    return json(400, { ok: false, error: "invalid_body" });
  }
  const field = (k: string) => String(fd.get(k) ?? "").trim();

  // Bots get a fake success so they do not adapt. Nothing is stored.
  if (field("website_hp")) return json(200, { ok: true, sent: false });
  const age = Date.now() - Number(field("_t"));
  // A person can hit this with autofill, so report it as an error they can retry.
  if (!(age >= MIN_FILL_MS && age <= MAX_FORM_AGE_MS)) return json(429, { ok: false, error: "form_timing" });

  const name = field("name").slice(0, 100);
  const email = field("email").toLowerCase().slice(0, 255);
  const brokerage = field("brokerage").slice(0, 150);
  const consent = field("casl_consent") === "yes";
  if (!name || !brokerage || !EMAIL_RE.test(email)) return json(400, { ok: false, error: "invalid_fields" });
  if (!consent && REALTOR_KIT.consentRequired) return json(400, { ok: false, error: "consent_required" });
  // The person must have seen the wording we are about to record.
  if (consent && field("consent_text_version") !== REALTOR_KIT.consentTextVersion) return json(409, { ok: false, error: "stale_consent_text" });

  const language = ["en", "zh", "zh-cn"].includes(field("consent_language")) ? field("consent_language") : "en";
  const zh = language !== "en";
  // Only a ticked box writes consent (and clears an earlier unsubscribe). An unticked one changes neither.
  const consentFields = consent
    ? {
        consent_given: true,
        consent_text: REALTOR_KIT.consentText[zh ? "zh" : "en"],
        consent_text_version: REALTOR_KIT.consentTextVersion,
        consent_language: language,
        consent_at: new Date().toISOString(),
        unsubscribed_at: null,
      }
    : {};
  const who = { brand: `eq.${REALTOR_KIT.brand}`, source: `eq.${REALTOR_KIT.source}`, email: `eq.${email}` };

  let lead: Lead;
  try {
    const save = async () => {
      const found = await leads("GET", { ...who, select: "*" });
      if (found.length) return (await leads("PATCH", who, { name, brokerage, ...consentFields }))[0];
      return (await leads("POST", {}, { brand: REALTOR_KIT.brand, source: REALTOR_KIT.source, email, name, brokerage, ...consentFields }))[0];
    };
    // 409 = the same address was inserted a moment ago; the second pass updates it.
    lead = await save().catch((err) => {
      if (err instanceof Error && err.message === "supabase_409") return save();
      throw err;
    });
  } catch (err) {
    return storageError(err);
  }

  try {
    return json(200, { ok: true, sent: await sendKit(lead, name, zh) });
  } catch (err) {
    console.error("realtor-kit send error:", err instanceof Error ? err.message : err);
    return json(502, { ok: false, error: "delivery_failed" });
  }
};
