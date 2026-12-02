import { NextResponse, type NextRequest } from "next/server";

const PROD_HOSTS = new Set(["androcare.in", "www.androcare.in"]);

export function middleware(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0].toLowerCase() ?? "";
  const key = process.env.INDEXNOW_KEY;

  // IndexNow key verification file at /<key>.txt when the key is configured.
  if (key && request.nextUrl.pathname === `/${key}.txt`) {
    return new Response(key, {
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }

  // Preview and staging hosts must never be indexed.
  const response = NextResponse.next();
  if (!PROD_HOSTS.has(host)) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|images/|og/|favicon.ico).*)"],
};
