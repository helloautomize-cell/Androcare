import { getPage, getPageSlugs } from "@/lib/pages";

export const dynamic = "force-static";

export function generateStaticParams() {
  return getPageSlugs().map((slug) => ({ slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return new Response(getPage(slug).js, {
    headers: {
      "content-type": "text/javascript; charset=utf-8",
      "cache-control": "public, max-age=3600, must-revalidate",
    },
  });
}
