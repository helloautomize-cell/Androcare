import type { Metadata } from "next";
import { PageScript } from "@/components/page-script";
import { JsonLd } from "@/components/json-ld";
import { getMeta, getPage } from "@/lib/pages";
import { getReactPage } from "@/lib/react-pages";
import { ogImagePath } from "@/lib/seo/schema";
import { site } from "@/lib/site";

const meta = getMeta("index")!;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: {
    canonical: site.url + "/",
    types: { "text/markdown": site.url + "/index.md" },
  },
  openGraph: {
    type: "website",
    siteName: site.brand,
    locale: "en_IN",
    title: meta.title,
    description: meta.description,
    url: site.url + "/",
    images: [{ url: ogImagePath("index"), width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export default function Home() {
  const extracted = getPage("index");
  const C = getReactPage("index")!;
  return (
    <>
      {/* eslint-disable-next-line react/no-danger */}
      <style dangerouslySetInnerHTML={{ __html: extracted.css }} />
      <C />
      <JsonLd slug="index" />
      <PageScript js={extracted.js} slug="index" />
    </>
  );
}
