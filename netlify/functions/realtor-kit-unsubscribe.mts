// Netlify Function (v2): unsubscribe for /realtor-kit emails.
// POST ?token= (mail clients' one-click, RFC 8058) or POST {token} (the unsubscribe page).
// GET never changes anything (link scanners open links); it only forwards to the page.
import { REALTOR_KIT } from "../../src/lib/realtorKit";
import { json, leads, storageError } from "../lib/realtorKitStore";

const TOKEN_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async (req: Request) => {
  let token = new URL(req.url).searchParams.get("token") ?? "";
  if (req.method === "GET") {
    const hash = TOKEN_RE.test(token) ? `#token=${token}` : "";
    return new Response(null, { status: 302, headers: { Location: `${REALTOR_KIT.siteUrl}/realtor-kit/unsubscribe${hash}` } });
  }
  if (req.method !== "POST") return json(405, { ok: false });
  if (!token && (req.headers.get("content-type") ?? "").includes("application/json")) {
    token = String((await req.json().catch(() => ({})))?.token ?? "");
  }
  if (!TOKEN_RE.test(token)) return json(400, { ok: false, error: "invalid_token" });

  try {
    const [lead] = await leads("GET", { unsubscribe_token: `eq.${token}`, select: "email,brand" });
    if (!lead) return json(404, { ok: false, error: "invalid_token" });
    // Every row for this address, so no other sign-up of theirs keeps receiving email.
    await leads("PATCH", { email: `eq.${lead.email}`, unsubscribed_at: "is.null" }, { unsubscribed_at: new Date().toISOString() });
    return json(200, { ok: true });
  } catch (err) {
    return storageError(err);
  }
};
