import { getAllPageMeta } from "@/lib/pages";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

/**
 * IndexNow submitter.
 *   GET /api/indexnow?all=1            submit every page URL
 *   GET /api/indexnow?urls=/faq/,/     submit specific paths
 * Needs INDEXNOW_KEY in the environment. The key file is served by
 * middleware.ts at /<key>.txt once the key is configured.
 */
export async function GET(request: Request) {
  const key = process.env.INDEXNOW_KEY;
  if (!key) {
    return Response.json(
      { error: "INDEXNOW_KEY is not configured. Generate it at launch, set the env var, and redeploy." },
      { status: 503 },
    );
  }

  const url = new URL(request.url);
  const host = new URL(site.url).hostname;
  let urls: string[] = [];

  if (url.searchParams.get("all") === "1") {
    urls = [site.url + "/", ...[...getAllPageMeta().values()].filter((m) => m.slug !== "index").map((m) => m.url)];
  } else if (url.searchParams.get("urls")) {
    urls = url.searchParams.get("urls")!.split(",").map((p) => {
      const path = p.trim();
      return path.startsWith("http") ? path : `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
    });
  } else {
    return Response.json({ error: "pass ?all=1 or ?urls=/path/" }, { status: 400 });
  }

  const payload = {
    host,
    key,
    keyLocation: `${site.url}/${key}.txt`,
    urlList: urls,
  };

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  return Response.json({ submitted: urls.length, indexNowStatus: res.status, urls });
}
