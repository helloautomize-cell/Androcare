import type { Metadata } from "next";
import { getMeta } from "@/lib/pages";
import { StaticPage } from "@/components/static-page";
import "../content/pages/index.css";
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
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/images/doctors/dr-g-rahul-reddy-hero-cutout-512.avif"
        imageSrcSet="/images/doctors/dr-g-rahul-reddy-hero-cutout-512.avif 512w, /images/doctors/dr-g-rahul-reddy-hero-cutout-768.avif 768w"
        imageSizes="(max-width: 560px) 210px, 495px"
        fetchPriority="high"
      />
      <StaticPage slug="index" inlineCss={false} />
    </>
  );
}
