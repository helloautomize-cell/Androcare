import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StaticPage } from "@/components/static-page";
import { TreatmentPageView } from "@/components/tp/treatment-page";
import { getMeta, getPageSlugs } from "@/lib/pages";
import { PageStyles } from "@/components/page-styles";
import { PageScript } from "@/components/page-script";
import { JsonLd } from "@/components/json-ld";
import { isTreatmentPage, getTreatmentPage } from "@/lib/treatment";
import { getReactPage } from "@/lib/react-pages";
import { ogImage } from "@/lib/seo/schema";
import { site } from "@/lib/site";

const slugs = getPageSlugs().filter((s) => s !== "index");

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const meta = getMeta(slug);
  if (!meta) return {};
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: meta.url,
      types: { "text/markdown": meta.url.replace(/\/$/, ".md") },
    },
    openGraph: {
      type: meta.type === "guide" ? "article" : "website",
      siteName: site.brand,
      locale: "en_IN",
      title: meta.title,
      description: meta.description,
      url: meta.url,
      images: [ogImage(slug)],
    },
    twitter: { card: "summary_large_image", images: [ogImage(slug).url] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();
  if (isTreatmentPage(slug)) {
    const { page, art } = getTreatmentPage(slug);
    return (
      <>
        <PageStyles slug={slug} />
        <TreatmentPageView P={page} art={art} slugKey={slug} />
        <JsonLd slug={slug} />
      </>
    );
  }
  const reactPage = getReactPage(slug);
  if (reactPage) {
    const C = reactPage;
    return (
      <>
        <PageStyles slug={slug} />
        <C />
        <JsonLd slug={slug} />
        <PageScript slug={slug} />
      </>
    );
  }
  return <StaticPage slug={slug} />;
}
