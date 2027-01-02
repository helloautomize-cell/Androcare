import type { MetadataRoute } from "next";
import { getPageSlugs, getSectionSlugs, markdownField } from "@/lib/pages";
import { getTreatmentSlugs } from "@/lib/treatment";
import { site } from "@/lib/site";

const img = (p: string) => `${site.url}${p}`;
const DOCTOR_PHOTO = img(site.person[0].photo.src);

const IMAGES: Record<string, string[]> = {
  index: [DOCTOR_PHOTO, img("/images/clinic/androcare-entrance.jpg")],
  "dr-rahul-reddy": [
    DOCTOR_PHOTO,
    img("/images/awards/national-fertility-awards-2022-trophy.jpg"),
    img("/images/awards/kalam-award-2021.jpg"),
    img("/images/awards/prathibha-puraskar-2016.jpg"),
    img("/images/awards/worldwide-achievers-2015.jpg"),
  ],
  "clinic-and-visit": [
    img("/images/clinic/androcare-entrance.jpg"),
    img("/images/clinic/reception.jpg"),
    img("/images/clinic/logo-wall.jpg"),
    img("/images/clinic/services-board.jpg"),
  ],
};

const HUBS = new Set(["male-infertility", "sexual-health", "microsurgery", "day-care-surgery", "mens-health"]);
const LEGAL = new Set(["privacy-policy", "terms", "patient-rights", "accessibility", "cookie-settings", "editorial-policy"]);
const TREATMENTS = new Set([...getTreatmentSlugs(), "varicocele-treatment"]);

function priority(slug: string): number {
  if (slug === "index") return 1;
  if (HUBS.has(slug) || slug === "dr-rahul-reddy") return 0.9;
  if (TREATMENTS.has(slug)) return 0.85;
  if (slug.includes("/")) return 0.75;
  if (LEGAL.has(slug)) return 0.3;
  return 0.8;
}

/** Every page in the content folders, so a new page is listed as soon as it is published. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [...getPageSlugs(), ...getSectionSlugs("answers"), ...getSectionSlugs("patient-guides")]
    .map((slug) => ({
      url: slug === "index" ? `${site.url}/` : `${site.url}/${slug}/`,
      lastModified: markdownField(slug, "last_updated"),
      images: IMAGES[slug],
      priority: priority(slug),
    }))
    .sort((a, b) => b.priority - a.priority);
}
