import type { Metadata } from "next";
import { StaticPage } from "@/components/static-page";
import { getMeta } from "@/lib/pages";
import { ogImagePath } from "@/lib/seo/schema";
import { site } from "@/lib/site";

const meta = getMeta("patient-guides")!;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: {
    canonical: meta.url,
    types: { "text/markdown": meta.url.replace(/\/$/, ".md") },
  },
  openGraph: {
    type: "website",
    siteName: site.brand,
    locale: "en_IN",
    title: meta.title,
    description: meta.description,
    url: meta.url,
    images: [{ url: ogImagePath("patient-guides"), width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export default function PatientGuidesIndex() {
  return <StaticPage slug="patient-guides" />;
}
