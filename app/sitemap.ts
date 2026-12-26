import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const img = (p: string) => `${site.url}${p}`;

const IMAGES = {
  home: [img("/images/clinic/androcare-entrance.jpg"), img("/images/doctors/dr-g-rahul-reddy-portrait.jpg")],
  doctor: [
    img("/images/doctors/dr-g-rahul-reddy-portrait.jpg"),
    img("/images/awards/national-fertility-awards-2022-trophy.jpg"),
    img("/images/awards/kalam-award-2021.jpg"),
    img("/images/awards/prathibha-puraskar-2016.jpg"),
    img("/images/awards/worldwide-achievers-2015.jpg"),
  ],
  clinic: [
    img("/images/clinic/androcare-entrance.jpg"),
    img("/images/clinic/reception.jpg"),
    img("/images/clinic/logo-wall.jpg"),
    img("/images/clinic/services-board.jpg"),
  ],
};

const ANSWER_SLUGS = [
  "low-sperm-count-treatment",
  "azoospermia-can-i-become-a-father",
  "low-sperm-count-without-ivf",
  "poor-sperm-motility-natural-pregnancy",
  "sperm-retrieval-procedure",
  "vasectomy-reversal-success",
  "male-infertility-tests",
  "when-should-men-get-sperm-tested",
  "casa-vs-regular-semen-analysis",
  "sperm-banking-who-needs-it",
  "andrologist-vs-urologist",
  "varicocele-surgery-or-not",
  "microsurgical-varicocele-surgery-fertility",
  "varicocele-symptoms",
  "varicocele-vs-hydrocele",
  "scrotal-heaviness-after-standing",
  "is-erectile-dysfunction-curable",
  "erection-problems-at-30",
  "shockwave-therapy-erectile-dysfunction",
  "penile-implant-when-recommended",
  "penile-doppler-test",
  "premature-ejaculation-treatment",
  "low-testosterone-symptoms",
  "andropause-symptoms",
  "delayed-puberty-in-boys",
  "gynaecomastia-or-chest-fat",
  "gynaecomastia-without-surgery",
  "enlarged-prostate-surgery-or-medicine",
  "night-urination-enlarged-prostate",
  "blood-in-urine-causes",
];

const GUIDE_SLUGS = [
  "male-infertility-causes-tests-treatment",
  "sperm-dna-fragmentation-test",
  "heat-and-sperm-count",
  "smoking-alcohol-vaping-sperm-quality",
  "fever-dengue-sperm-count",
  "obesity-diabetes-sperm-quality",
  "azoospermia-causes-tests-sperm-retrieval",
  "obstructive-azoospermia-causes",
  "non-obstructive-azoospermia-fsh-testis-size",
  "klinefelter-y-chromosome-microdeletion-tests",
  "cryptozoospermia-few-sperm",
  "micro-tese-preparation-recovery",
  "trying-to-conceive-couple-fertility-roadmap",
  "fertile-window-timing-husbands",
  "iui-vs-ivf-vs-icsi-semen-result",
  "unexplained-infertility-male-factor",
  "fathers-age-and-fertility",
  "sperm-booster-supplements-evidence",
  "erectile-dysfunction-causes-tests-treatment",
  "erection-tablets-pde5-inhibitors-safe-use",
  "erectile-dysfunction-and-diabetes",
  "erectile-dysfunction-heart-disease-warning",
  "performance-anxiety-psychological-erectile-dysfunction",
  "buying-ed-medicines-online-risks",
  "ejaculation-and-sexual-desire-problems-in-men",
  "delayed-ejaculation-causes-treatment",
  "retrograde-ejaculation-dry-orgasm",
  "low-sex-drive-in-men-causes",
  "painful-ejaculation-causes",
  "blood-in-semen-haematospermia",
  "peyronies-disease-penile-curvature-treatment",
  "curved-erection-normal-or-peyronies",
  "penile-fracture-emergency-signs",
  "priapism-prolonged-erection-emergency",
  "penile-lumps-spots-rashes-causes",
  "normal-penis-size-worry-counselling",
  "testicular-pain-lumps-swellings-causes",
  "testicular-torsion-symptoms-emergency",
  "testicular-self-exam-lump",
  "epididymitis-orchitis-causes-treatment",
  "undescended-testis-boys-adults",
  "varicocele-in-teenagers",
  "adult-circumcision-reasons-techniques-recovery",
  "phimosis-in-adults-treatment",
  "balanitis-in-diabetic-men",
  "paraphimosis-stuck-foreskin-emergency",
  "recovery-after-circumcision-week-by-week",
  "short-frenulum-frenuloplasty",
  "prostate-urinary-problems-men-after-40",
  "psa-test-explained-raised-result",
  "chronic-prostatitis-pelvic-pain-men",
  "urinary-tract-infection-in-men",
  "flexible-cystoscopy-what-to-expect",
  "sexual-side-effects-prostate-medicines-surgery",
  "low-testosterone-in-men-symptoms-tests-treatment",
  "testosterone-therapy-and-fertility",
  "reliable-testosterone-blood-test",
  "anabolic-steroids-gym-supplements-sperm-hormones",
  "early-puberty-in-boys-signs-parents",
  "obesity-sleep-apnoea-low-testosterone",
];

const ORDER: { path: string; images?: string[] }[] = [
  { path: "/", images: IMAGES.home },
  { path: "/dr-rahul-reddy/", images: IMAGES.doctor },
  { path: "/male-infertility/" },
  { path: "/sexual-health/" },
  { path: "/microsurgery/" },
  { path: "/day-care-surgery/" },
  { path: "/mens-health/" },
  { path: "/andrology-lab/" },
  { path: "/azoospermia-sperm-retrieval/" },
  { path: "/clinic-and-visit/", images: IMAGES.clinic },
  { path: "/contact/" },
  { path: "/cosmetic-circumcision-preputioplasty/" },
  { path: "/couple-fertility-evaluation/" },
  { path: "/erectile-dysfunction-penile-doppler/" },
  { path: "/faq/" },
  { path: "/low-testosterone/" },
  { path: "/penile-implants/" },
  { path: "/premature-delayed-ejaculation/" },
  { path: "/privacy-policy/" },
  { path: "/prostatitis-clinic/" },
  { path: "/puberty-clinic/" },
  { path: "/semen-analysis/" },
  { path: "/sperm-banking/" },
  { path: "/stapler-circumcision/" },
  { path: "/terms/" },
  { path: "/varicocele-treatment/" },
  { path: "/hydrocele-surgery/" },
  { path: "/inguinal-hernia-surgery/" },
  { path: "/pelvic-floor-therapy/" },
  { path: "/prp-p-shot/" },
  { path: "/shockwave-therapy/" },
  { path: "/testicular-implants/" },
  { path: "/testicular-pain-clinic/" },
  { path: "/patient-rights/" },
  { path: "/accessibility/" },
  { path: "/cookie-settings/" },
  { path: "/editorial-policy/" },
  { path: "/answers/" },
  ...ANSWER_SLUGS.map((slug) => ({ path: `/answers/${slug}/` })),
  { path: "/patient-guides/" },
  ...GUIDE_SLUGS.map((slug) => ({ path: `/patient-guides/${slug}/` })),
];

const HUBS = new Set(["male-infertility", "sexual-health", "microsurgery", "day-care-surgery", "mens-health"]);
const LEGAL = new Set(["privacy-policy", "terms", "patient-rights", "accessibility", "cookie-settings", "editorial-policy"]);
const GUIDES = new Set([
  "andrology-lab",
  "azoospermia-sperm-retrieval",
  "cosmetic-circumcision-preputioplasty",
  "couple-fertility-evaluation",
  "erectile-dysfunction-penile-doppler",
  "low-testosterone",
  "penile-implants",
  "premature-delayed-ejaculation",
  "prostatitis-clinic",
  "puberty-clinic",
  "semen-analysis",
  "sperm-banking",
  "stapler-circumcision",
  "varicocele-treatment",
  "hydrocele-surgery",
  "inguinal-hernia-surgery",
  "pelvic-floor-therapy",
  "prp-p-shot",
  "shockwave-therapy",
  "testicular-implants",
  "testicular-pain-clinic",
]);

function slugFromPath(pathname: string): string {
  return pathname === "/" ? "index" : pathname.replace(/^\/|\/$/g, "");
}

function lastUpdated(slug: string): string {
  const file = path.join(process.cwd(), "public", `${slug}.md`);
  if (fs.existsSync(file)) {
    const head = fs.readFileSync(file, "utf8").slice(0, 800);
    const match = head.match(/^last_updated:\s*(\d{4}-\d{2}-\d{2})\s*$/m);
    if (match) return match[1];
  }
  return "2026-12-01";
}

function priorityAndFrequency(slug: string): Pick<MetadataRoute.Sitemap[number], "priority" | "changeFrequency"> {
  if (slug === "index") return { priority: 1, changeFrequency: "monthly" };
  if (HUBS.has(slug)) return { priority: 0.9, changeFrequency: "monthly" };
  if (GUIDES.has(slug)) return { priority: 0.85, changeFrequency: "monthly" };
  if (slug === "faq" || slug === "contact" || slug === "answers" || slug === "patient-guides") return { priority: 0.8, changeFrequency: "monthly" };
  if (slug.startsWith("answers/") || slug.startsWith("patient-guides/")) return { priority: 0.75, changeFrequency: "monthly" };
  if (slug === "dr-rahul-reddy" || slug === "clinic-and-visit") return { priority: 0.8, changeFrequency: "yearly" };
  if (LEGAL.has(slug)) return { priority: 0.3, changeFrequency: "yearly" };
  return { priority: 0.6, changeFrequency: "monthly" };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return ORDER.map(({ path: pathname, images }) => {
    const slug = slugFromPath(pathname);
    return {
      url: `${site.url}${pathname}`,
      lastModified: lastUpdated(slug),
      images,
      ...priorityAndFrequency(slug),
    };
  });
}
