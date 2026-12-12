import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StaticPage } from "@/components/static-page";
import { getMeta } from "@/lib/pages";
import { ogImagePath } from "@/lib/seo/schema";
import { site } from "@/lib/site";

const GUIDES_DIR = path.join(process.cwd(), "content", "pages", "patient-guides");

const slugs = fs
  .readdirSync(GUIDES_DIR)
  .filter((f) => f.endsWith(".html"))
  .map((f) => f.replace(/\.html$/, ""));

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const meta = getMeta(`patient-guides/${slug}`);
  if (!meta) return {};
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: meta.url,
      types: { "text/markdown": meta.url.replace(/\/$/, ".md") },
    },
    openGraph: {
      type: "article",
      siteName: site.brand,
      locale: "en_IN",
      title: meta.title,
      description: meta.description,
      url: meta.url,
      images: [{ url: ogImagePath(`patient-guides/${slug}`), width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();
  return <StaticPage slug={`patient-guides/${slug}`} />;
}
