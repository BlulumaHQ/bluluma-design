// Supabase (PostgREST) access for /realtor-kit. Table: supabase/migrations/*_realtor_kit_leads.sql
// Required Netlify env var: SUPABASE_SERVICE_ROLE_KEY. Without it the functions answer 503.

const SUPABASE_URL = "https://uzdjwpkgldzhnoxjeyrw.supabase.co";
const TABLE = "realtor_kit_leads";

export const env = (name: string): string | undefined => Netlify.env.get(name);

export const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export interface Lead {
  id: string;
  email: string;
  consent_given: boolean;
  unsubscribe_token: string;
  unsubscribed_at: string | null;
  email_0_sent_at: string | null;
}

/** Calls the leads table; returns the affected rows, throws on any HTTP error. */
export async function leads(method: "GET" | "POST" | "PATCH", query: Record<string, string>, body?: unknown): Promise<Lead[]> {
  const key = env("SUPABASE_SERVICE_ROLE_KEY");
  if (!key) throw new Error("not_configured");
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${TABLE}?${new URLSearchParams(query)}`, {
    method,
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=representation" },
    ...(body ? { body: JSON.stringify(body) } : {}),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`supabase_${res.status}`);
  return res.json();
}

/** Missing key or missing table (PostgREST 404) means "not set up yet", not a crash. */
export const storageError = (err: unknown) => {
  const message = err instanceof Error ? err.message : String(err);
  console.error("realtor-kit storage error:", message);
  return message === "not_configured" || message === "supabase_404"
    ? json(503, { ok: false, error: "not_configured" })
    : json(502, { ok: false, error: "storage_failed" });
};
