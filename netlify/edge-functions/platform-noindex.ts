// Netlify Edge Function: X-Robots-Tag noindex on platform hosts (*.netlify.app etc.) only.
// Custom domains pass through untouched.
const PLATFORM_HOST = /(^|\.)(lovable\.app|workers\.dev|pages\.dev|netlify\.app)$/i;

function withNoindex(request: Request, response: Response): Response {
  const url = new URL(request.url);
  const host = url.hostname.replace(/\.$/, "");
  // /realtor-kit is a preview until launch: noindex on every host (remove with the NOINDEX entry in LocaleHead.tsx).
  const previewPage = /^(\/(zh|zh-cn))?\/realtor-kit(\/unsubscribe)?\/?$/.test(url.pathname);
  if (!PLATFORM_HOST.test(host) && !previewPage) return response;
  if (!(response.headers.get("content-type") ?? "").includes("text/html")) return response;
  const headers = new Headers(response.headers);
  headers.set("X-Robots-Tag", "noindex, nofollow");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

export default async (request: Request, context: { next: () => Promise<Response> }) =>
  withNoindex(request, await context.next());

export const config = { path: "/*" };
