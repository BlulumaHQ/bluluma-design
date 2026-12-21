// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { REALTOR_KIT } from "@/lib/realtorKit";
import subscribe from "../../netlify/functions/realtor-kit.mts";
import unsubscribe from "../../netlify/functions/realtor-kit-unsubscribe.mts";

const TOKEN = "11111111-2222-3333-4444-555555555555";
let vars: Record<string, string>;
let rows: Record<string, unknown>[];
let calls: { url: string; method: string; body: any }[];

beforeEach(() => {
  vars = { SUPABASE_SERVICE_ROLE_KEY: "test-key", RESEND_API_KEY: "test-resend", REALTOR_KIT_PDF_URL: "https://example.com/kit.pdf" };
  rows = [];
  calls = [];
  vi.stubGlobal("Netlify", { env: { get: (k: string) => vars[k] } });
  // Minimal in-memory stand-in for PostgREST and Resend. No network.
  vi.stubGlobal("fetch", vi.fn(async (input: string, init: RequestInit) => {
    const url = new URL(input);
    const body = init.body ? JSON.parse(String(init.body)) : undefined;
    calls.push({ url: input, method: String(init.method), body });
    if (url.host === "api.resend.com") return new Response("{}", { status: 200 });
    const match = (r: Record<string, unknown>) =>
      [...url.searchParams].every(([k, v]) => k === "select" || (v === "is.null" ? r[k] == null : `eq.${r[k]}` === v));
    if (init.method === "POST") {
      const row = { id: `id${rows.length}`, unsubscribe_token: TOKEN, consent_given: false, unsubscribed_at: null, email_0_sent_at: null, ...body };
      rows.push(row);
      return Response.json([row]);
    }
    const hit = rows.filter(match);
    if (init.method === "PATCH") hit.forEach((r) => Object.assign(r, body));
    return Response.json(hit);
  }));
});
afterEach(() => vi.unstubAllGlobals());

const submit = (over: Record<string, string> = {}) => {
  const fd = new FormData();
  const data = {
    name: "Test Person", email: "Test@Example.com", brokerage: "Test Realty", casl_consent: "yes", website_hp: "",
    _t: String(Date.now() - 10_000), consent_text_version: REALTOR_KIT.consentTextVersion, consent_language: "en", ...over,
  };
  Object.entries(data).forEach(([k, v]) => fd.set(k, v));
  return subscribe(new Request("https://bluluma.com/.netlify/functions/realtor-kit", { method: "POST", body: fd }));
};
const resendCalls = () => calls.filter((c) => c.url.includes("resend.com"));
const unsub = (method: string, query = "", body?: unknown) =>
  unsubscribe(new Request(`https://bluluma.com/x${query}`, { method, headers: { "Content-Type": "application/json" }, ...(body ? { body: JSON.stringify(body) } : {}) }));

describe("realtor-kit subscribe", () => {
  it("records brand, source, email, date and consent, and sends nothing by default", async () => {
    const res = await submit();
    expect(await res.json()).toEqual({ ok: true, sent: false });
    expect(rows[0]).toMatchObject({
      brand: "Bluluma", source: "realtor-kit", email: "test@example.com", consent_given: true,
      consent_text: REALTOR_KIT.consentText.en, consent_text_version: REALTOR_KIT.consentTextVersion,
    });
    expect(Date.parse(String(rows[0].consent_at))).not.toBeNaN();
    expect(resendCalls()).toHaveLength(0);
    expect(rows[0].email_0_sent_at).toBeNull();
  });

  it.each(["1", "TRUE", "yes", ""])("stays off for REALTOR_KIT_SEND_ENABLED=%j", async (value) => {
    vars.REALTOR_KIT_SEND_ENABLED = value;
    await submit();
    expect(resendCalls()).toHaveLength(0);
  });

  it("when switched on sends once per address, with unsubscribe link and headers", async () => {
    vars.REALTOR_KIT_SEND_ENABLED = "true";
    expect(await (await submit()).json()).toEqual({ ok: true, sent: true });
    await submit();
    expect(rows).toHaveLength(1);
    expect(resendCalls()).toHaveLength(1);
    const mail = resendCalls()[0].body;
    expect(mail.to).toEqual(["test@example.com"]);
    expect(mail.text).toContain("https://example.com/kit.pdf");
    expect(mail.text).toContain(REALTOR_KIT.mailingAddress);
    expect(mail.text).toContain(`/realtor-kit/unsubscribe#token=${TOKEN}`);
    expect(mail.headers["List-Unsubscribe"]).toContain(TOKEN);
  });

  it("rejects missing consent, stale wording, bots and missing storage", async () => {
    expect((await submit({ casl_consent: "" })).status).toBe(400);
    expect((await submit({ consent_text_version: "old" })).status).toBe(409);
    expect((await submit({ website_hp: "spam" })).status).toBe(200);
    expect(calls).toHaveLength(0);
    delete vars.SUPABASE_SERVICE_ROLE_KEY;
    expect((await submit()).status).toBe(503);
    expect(calls).toHaveLength(0);
  });
});

describe("realtor-kit unsubscribe", () => {
  it("does nothing on GET, marks the lead on POST, and a new ticked box re-subscribes", async () => {
    await submit();
    expect((await unsub("GET", `?token=${TOKEN}`)).status).toBe(302);
    expect(rows[0].unsubscribed_at).toBeNull();
    expect((await unsub("POST", "", { token: TOKEN })).status).toBe(200);
    expect(rows[0].unsubscribed_at).toBeTruthy();
    await submit();
    expect(rows[0].unsubscribed_at).toBeNull();
  });

  it("supports one-click and rejects bad tokens", async () => {
    await submit();
    expect((await unsub("POST", "?token=nope")).status).toBe(400);
    expect((await unsub("POST", "?token=99999999-2222-3333-4444-555555555555")).status).toBe(404);
    expect((await unsub("POST", `?token=${TOKEN}`)).status).toBe(200);
    expect(rows[0].unsubscribed_at).toBeTruthy();
  });
});
