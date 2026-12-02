import { robotsTxt, robotsPreviewTxt } from "@/lib/crawl-robots";

export const dynamic = "force-dynamic";

const PROD_HOSTS = new Set(["androcare.in", "www.androcare.in"]);
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1"]);

/**
 * Production serves the full robots.txt. Every other host (preview,
 * staging, unknown) serves disallow-all so it can never be indexed.
 */
export function GET(request: Request) {
  const host = new URL(request.url).hostname.toLowerCase();
  const serveFull = PROD_HOSTS.has(host) || LOCAL_HOSTS.has(host);
  return new Response(serveFull ? robotsTxt : robotsPreviewTxt, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
