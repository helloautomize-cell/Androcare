import { allPageCss } from "@/lib/page-css";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [...allPageCss().keys()].map((hash) => ({ hash }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ hash: string }> }) {
  const { hash } = await params;
  return new Response(allPageCss().get(hash) ?? "", {
    headers: {
      "content-type": "text/css; charset=utf-8",
      "cache-control": "public, max-age=31536000, immutable",
    },
  });
}
