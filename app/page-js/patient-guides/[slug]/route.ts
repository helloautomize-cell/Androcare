import fs from "node:fs";
import path from "node:path";
import { getPage } from "@/lib/pages";

export const dynamic = "force-static";

const GUIDES_DIR = path.join(process.cwd(), "content", "pages", "patient-guides");

export function generateStaticParams() {
  return fs
    .readdirSync(GUIDES_DIR)
    .filter((f) => f.endsWith(".html"))
    .map((f) => ({ slug: f.replace(/\.html$/, "") }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return new Response(getPage(`patient-guides/${slug}`).js, {
    headers: {
      "content-type": "text/javascript; charset=utf-8",
      "cache-control": "public, max-age=3600, must-revalidate",
    },
  });
}
