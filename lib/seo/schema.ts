import fs from "node:fs";
import path from "node:path";
import { getMeta, getPage, markdownField } from "@/lib/pages";
import { getTreatmentPage, isTreatmentPage } from "@/lib/treatment";
import { site } from "@/lib/site";

type JsonObject = Record<string, any>;

export const SITE_URL = site.url.replace(/\/$/, "");
export const MEDICAL_REVIEW_DATE = "2026-12-01";

export const IDS = {
  website: `${SITE_URL}/#website`,
  organization: `${SITE_URL}/#organization`,
  clinic: `${SITE_URL}/#clinic`,
  lab: `${SITE_URL}/#andrology-lab`,
  physician: `${SITE_URL}/#dr-g-rahul-reddy`,
} as const;

const PHOTO_ID = `${SITE_URL}/#dr-g-rahul-reddy-photo`;

const ref = (id: string) => ({ "@id": id });
const AGENCY_ID = `${site.agency.url.replace(/\/$/, "")}/#organization`;

const abs = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
const plain = (text: string) => text.replace(/\[\[\d+\]\]/g, "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const pagePath = (slug: string) => (slug === "index" ? "/" : `/${slug}/`);
const pageUrl = (slug: string) => abs(pagePath(slug));

function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function ogImagePath(slug: string): string {
  const file = `${slug}.png`;
  return fs.existsSync(path.join(process.cwd(), "public", "og", file)) ? `/og/${file}` : "/og/index.png";
}

const DOCTOR_PHOTO = site.person[0].photo;

/** Share image: the doctor's own photo on his page, the page card everywhere else. */
export function ogImage(slug: string): { url: string; width: number; height: number } {
  if (slug === "dr-rahul-reddy") return { url: DOCTOR_PHOTO.src, width: DOCTOR_PHOTO.width, height: DOCTOR_PHOTO.height };
  return { url: ogImagePath(slug), width: 1200, height: 630 };
}

function imageObject(url: string, width = 1200, height = 630): JsonObject {
  return { "@type": "ImageObject", url, width, height };
}

const address = {
  "@type": "PostalAddress",
  ...site.address,
};

const geo = site.geo
  ? {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    }
  : undefined;

const openingHoursSpecification = site.hours
  ? [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: site.hours.days,
        opens: site.hours.opens,
        closes: site.hours.closes,
      },
    ]
  : undefined;

const INDIA = { "@type": "Country", name: "India", alternateName: "IN" };
const state = (name: string) => ({ "@type": "State", name, containedInPlace: INDIA });
const city = (name: string, stateName: string) => ({
  "@type": "City",
  name,
  containedInPlace: { "@type": "State", name: stateName, containedInPlace: INDIA },
});

const STATES = new Set(["Telangana", "Andhra Pradesh"]);
const AREA_SERVED = site.areasServed.map((name) => (STATES.has(name) ? state(name) : city(name, "Telangana")));

const organizationProfileUrls = [
  site.profiles.googleBusiness,
  site.profiles.practo,
  site.profiles.youtube,
  site.profiles.instagram,
  site.profiles.facebook,
].filter(Boolean);
const physicianProfileUrls = [site.profiles.practoDoctor].filter(Boolean);

const CLINIC_AWARDS = ["Best Male Fertility Centre in India, awarded to Androcare, ETHealthWorld National Fertility Awards, 2020"];

function entityKind(type: unknown): "condition" | "procedure" | "test" | null {
  if (type === "MedicalCondition") return "condition";
  if (type === "MedicalProcedure") return "procedure";
  if (type === "MedicalTest") return "test";
  return null;
}

function semanticEntityId(kind: "condition" | "procedure" | "test", name: string): string {
  return `${SITE_URL}/#${kind}-${slugify(name)}`;
}

function semanticKey(node: JsonObject): string | null {
  const kind = entityKind(node["@type"]);
  if (!kind || typeof node.name !== "string") return null;
  return `${kind}-${slugify(node.name)}`;
}

function treatment(name: string): JsonObject {
  const canonicalSlug = ENTITY_CANONICAL_SLUG[`procedure-${slugify(name)}`];
  return { "@type": "MedicalProcedure", name, ...(canonicalSlug ? { url: pageUrl(canonicalSlug) } : {}) };
}

const ENTITY_CANONICAL_SLUG: Record<string, string> = {
  "condition-azoospermia": "azoospermia-sperm-retrieval",
  "condition-chronic-prostatitis": "prostatitis-clinic",
  "condition-delayed-ejaculation": "premature-delayed-ejaculation",
  "condition-delayed-puberty": "puberty-clinic",
  "condition-erectile-dysfunction": "erectile-dysfunction-penile-doppler",
  "condition-gynaecomastia": "puberty-clinic",
  "condition-hydrocele": "hydrocele-surgery",
  "condition-infertility": "couple-fertility-evaluation",
  "condition-male-infertility": "male-infertility",
  "condition-phimosis": "cosmetic-circumcision-preputioplasty",
  "condition-premature-ejaculation": "premature-delayed-ejaculation",
  "condition-testosterone-deficiency": "low-testosterone",
  "condition-undescended-testis": "puberty-clinic",
  "condition-varicocele": "varicocele-treatment",
  "procedure-circumcision": "stapler-circumcision",
  "procedure-microsurgical-varicocelectomy": "varicocele-treatment",
  "procedure-penile-prosthesis-implantation": "penile-implants",
  "procedure-preputioplasty": "cosmetic-circumcision-preputioplasty",
  "procedure-sperm-cryopreservation": "sperm-banking",
  "procedure-stapler-circumcision": "stapler-circumcision",
  "procedure-surgical-sperm-retrieval": "azoospermia-sperm-retrieval",
  "test-couple-fertility-evaluation": "couple-fertility-evaluation",
  "test-penile-doppler-ultrasound": "erectile-dysfunction-penile-doppler",
  "test-semen-analysis": "semen-analysis",
  "test-sperm-dna-fragmentation-test": "andrology-lab",
};

const ENTITY_ENRICHMENTS: Record<string, JsonObject> = {
  "condition-azoospermia": {
    alternateName: ["No sperm in the semen", "Nil sperm count", "Zero sperm count"],
    description: "A semen result in which no sperm are seen. It can be obstructive, where sperm are produced but cannot get out, or non-obstructive, where production is impaired.",
    possibleTreatment: [treatment("Surgical sperm retrieval")],
  },
  "condition-chronic-prostatitis": {
    alternateName: ["Chronic pelvic pain syndrome", "CP/CPPS"],
    description: "Long-running prostate or pelvic pain, often with urinary or ejaculatory symptoms. Chronic pelvic pain syndrome is the most common form.",
    signOrSymptom: ["Pelvic or perineal pain", "Pain after ejaculation", "Urinary frequency or discomfort"],
  },
  "condition-delayed-ejaculation": {
    description: "A persistent difficulty or delay in reaching ejaculation despite adequate stimulation and desire.",
  },
  "condition-delayed-puberty": {
    description: "Puberty that starts later than the expected age range in boys and needs assessment when testicular enlargement has not begun in time.",
  },
  "condition-erectile-dysfunction": {
    alternateName: ["ED", "Erection problem", "Impotence"],
    description: "Persistent difficulty getting or keeping an erection firm enough for satisfactory sexual activity. It can be vascular, hormonal, neurological, medicine-related or psychological.",
    signOrSymptom: ["Difficulty getting an erection", "Difficulty maintaining an erection", "Reduced morning erections"],
    possibleTreatment: [treatment("Penile prosthesis implantation")],
  },
  "condition-gynaecomastia": {
    description: "Benign enlargement of breast gland tissue in males, common in puberty but assessed when persistent, painful or one-sided.",
  },
  "condition-infertility": {
    description: "Difficulty conceiving after twelve months of regular unprotected intercourse, or after six months when the female partner is thirty-five or older.",
  },
  "condition-male-infertility": {
    alternateName: ["Male factor infertility", "Low sperm count"],
    description: "A male factor contributing to a couple's difficulty conceiving, including low sperm production, poor sperm movement, blockage, hormone, genetic, ejaculation or lifestyle causes.",
    possibleTreatment: [treatment("Microsurgical varicocelectomy"), treatment("Surgical sperm retrieval")],
  },
  "condition-phimosis": {
    alternateName: ["Tight foreskin"],
    description: "A foreskin that is too tight to retract comfortably. Treatment depends on scarring, symptoms and whether the foreskin can be preserved.",
    signOrSymptom: ["Tight foreskin", "Painful retraction", "Ballooning during urination", "Recurrent inflammation"],
    possibleTreatment: [treatment("Preputioplasty"), treatment("Circumcision")],
  },
  "condition-premature-ejaculation": {
    alternateName: ["Early ejaculation"],
    description: "Ejaculation that happens sooner than desired, with poor control and distress for the man or couple.",
  },
  "condition-testosterone-deficiency": {
    alternateName: ["Low testosterone", "Male hypogonadism", "Andropause"],
    description: "A clinical and biochemical pattern of compatible symptoms with repeatedly low morning testosterone levels, also called male hypogonadism.",
    signOrSymptom: ["Low libido", "Fatigue", "Reduced morning erections", "Low mood", "Loss of muscle mass"],
  },
  "condition-undescended-testis": {
    description: "A testis that has not descended fully into the scrotum, also called cryptorchidism.",
  },
  "condition-varicocele": {
    alternateName: ["Enlarged veins in the scrotum", "Swollen veins in the scrotum"],
    description: "Enlarged veins in the pampiniform plexus above the testis. Most do not need treatment; repair is considered when pain, testicular growth or fertility is affected.",
    signOrSymptom: ["Scrotal heaviness or aching", "Visible or palpable enlarged veins", "Reduced sperm quality", "Testicular size difference"],
    possibleTreatment: [treatment("Microsurgical varicocelectomy")],
  },
  "procedure-circumcision": {
    bodyLocation: "Foreskin of the penis",
    howPerformed: "The foreskin is removed surgically, with the technique chosen after examination and counselling.",
    procedureType: "https://schema.org/SurgicalProcedure",
  },
  "procedure-microsurgical-varicocelectomy": {
    alternateName: ["Microsurgical varicocele ligation", "Varicocele microsurgery", "Varicocele ligation"],
    bodyLocation: "Testicular veins in the spermatic cord",
    howPerformed: "Through a small cut below the groin, the surgeon uses an operating microscope to tie the faulty veins while preserving the testicular artery and lymphatic channels.",
    followup: "Semen quality is usually rechecked three to four months after surgery.",
    procedureType: "https://schema.org/SurgicalProcedure",
  },
  "procedure-penile-prosthesis-implantation": {
    alternateName: ["Penile implant", "Penile implant surgery"],
    bodyLocation: "Penis",
    howPerformed: "A malleable or inflatable device is placed inside the erectile bodies during surgery for carefully selected men whose erectile dysfunction has not responded to other treatment.",
    procedureType: "https://schema.org/SurgicalProcedure",
  },
  "procedure-preputioplasty": {
    bodyLocation: "Foreskin of the penis",
    howPerformed: "The tight part of the foreskin is released and reshaped so the foreskin can retract while being preserved.",
    procedureType: "https://schema.org/SurgicalProcedure",
  },
  "procedure-sperm-cryopreservation": {
    alternateName: ["Sperm banking", "Sperm freezing"],
    howPerformed: "A semen sample is screened, mixed with a protective freezing solution, divided into labelled straws and stored in liquid nitrogen.",
    preparation: "Blood tests for infections such as HIV and hepatitis are needed before storage.",
    procedureType: "https://schema.org/NoninvasiveProcedure",
  },
  "procedure-stapler-circumcision": {
    bodyLocation: "Foreskin of the penis",
    howPerformed: "A single-use stapler device cuts the foreskin and closes the wound edge at the same time.",
    procedureType: "https://schema.org/SurgicalProcedure",
  },
  "procedure-surgical-sperm-retrieval": {
    bodyLocation: "Epididymis or testis",
    howPerformed: "Sperm are retrieved directly from the epididymis or testis using techniques such as TESA, PESA or micro-TESE, usually for use with ICSI.",
    procedureType: "https://schema.org/SurgicalProcedure",
  },
  "test-couple-fertility-evaluation": {
    description: "A coordinated fertility assessment of both partners so male and female factors are interpreted together in one plan.",
  },
  "test-penile-doppler-ultrasound": {
    description: "An ultrasound study of penile blood flow after a medicine-induced erection, used when the result will change erectile dysfunction treatment.",
  },
  "test-semen-analysis": {
    alternateName: ["Semen test", "Sperm count test"],
    description: "A laboratory test measuring semen volume, sperm concentration, total count, motility, vitality and shape against World Health Organization reference limits.",
    normalRange: "WHO 2021 lower reference limits include volume 1.4 mL, concentration 16 million/mL, total count 39 million, progressive motility 30%, vitality 54% and normal forms 4%.",
  },
  "test-sperm-dna-fragmentation-test": {
    alternateName: ["Sperm DNA fragmentation index", "DFI test"],
    description: "A specialist test measuring the share of sperm with fragmented DNA, used in selected cases such as unexplained infertility, recurrent miscarriage or failed assisted reproduction.",
  },
};

function decodeHtml(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}

function stripHtml(input: string): string {
  return decodeHtml(input.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

function extractCitations(html: string): JsonObject[] {
  const citations: JsonObject[] = [];
  const re = /<li\s+id="src-\d+"[^>]*>([\s\S]*?)<\/li>/gi;
  for (const match of html.matchAll(re)) {
    const inner = match[1];
    const href = inner.match(/href="([^"]+)"/i)?.[1];
    const name = stripHtml(inner).replace(/\s+([,.;:])/g, "$1");
    if (!name) continue;
    citations.push({
      "@type": "CreativeWork",
      name,
      ...(href ? { url: decodeHtml(href) } : {}),
    });
  }
  return citations;
}

const legacyCache = new Map<string, JsonObject[]>();

function legacyNodes(slug: string): JsonObject[] {
  const cached = legacyCache.get(slug);
  if (cached) return cached;
  let nodes: JsonObject[] = [];
  try {
    const parsed = JSON.parse(getPage(slug).jsonld || "{}");
    nodes = Array.isArray(parsed["@graph"]) ? parsed["@graph"] : [];
  } catch {
    nodes = [];
  }
  legacyCache.set(slug, nodes);
  return nodes;
}

function rewriteIds(value: any, map: Map<string, string>): any {
  if (Array.isArray(value)) return value.map((item) => rewriteIds(item, map));
  if (!value || typeof value !== "object") return value;
  const out: JsonObject = {};
  for (const [key, item] of Object.entries(value)) {
    out[key] = key === "@id" && typeof item === "string" && map.has(item) ? map.get(item) : rewriteIds(item, map);
  }
  return out;
}

function compact(value: any): any {
  if (Array.isArray(value)) {
    const arr = value.map(compact).filter((item) => item !== undefined);
    return arr.length ? arr : undefined;
  }
  if (!value || typeof value !== "object") return value === undefined ? undefined : value;
  const out: JsonObject = {};
  for (const [key, item] of Object.entries(value)) {
    const cleaned = compact(item);
    if (cleaned !== undefined && cleaned !== "" && !(Array.isArray(cleaned) && !cleaned.length)) out[key] = cleaned;
  }
  return Object.keys(out).length ? out : undefined;
}

function enhanceEntity(node: JsonObject, slug: string): JsonObject {
  const key = semanticKey(node);
  const enrichment = key ? ENTITY_ENRICHMENTS[key] : undefined;
  // Only entities with their own treatment page carry a url, so one @id reads the same on every page.
  const own = key ? ENTITY_CANONICAL_SLUG[key] ?? (isTreatmentPage(slug) ? slug : undefined) : undefined;
  const out: JsonObject = {
    ...node,
    ...(enrichment ?? {}),
    url: own ? pageUrl(own) : undefined,
    mainEntityOfPage: own ? ref(`${pageUrl(own)}#webpage`) : undefined,
  };
  if (Array.isArray(enrichment?.alternateName)) out.alternateName = [...new Set(enrichment.alternateName)];
  if (out.name === "Semen analysis") out.alternateName = ["Semen test", "Sperm count test"];
  if (out.name === "Circumcision" && Array.isArray(out.alternateName)) {
    out.alternateName = out.alternateName.filter((x: string) => x !== "Stapler circumcision");
    if (!out.alternateName.length) delete out.alternateName;
  }
  if (out.name === "Sperm cryopreservation") out.procedureType = "https://schema.org/NoninvasiveProcedure";
  if (Array.isArray(out.alternateName)) out.alternateName = [...new Set(out.alternateName)].filter((x) => x !== out.name);
  return compact(out);
}

function enhanceFaq(node: JsonObject, slug: string): JsonObject {
  // Treatment pages show the questions from their content file, so the schema reads the same file.
  const shown = isTreatmentPage(slug) ? getTreatmentPage(slug).page.faq?.qs : undefined;
  const questions: JsonObject[] = shown
    ? shown.map(([q, a]) => ({ "@type": "Question", name: plain(q), acceptedAnswer: { "@type": "Answer", text: plain(a) } }))
    : Array.isArray(node.mainEntity) ? node.mainEntity : [];
  return compact({
    ...node,
    isPartOf: ref(`${pageUrl(slug)}#webpage`),
    mainEntity: questions.map((question: JsonObject) => ({
      ...question,
      name: typeof question.name === "string" ? question.name.replace(/\s+/g, " ").trim() : question.name,
      acceptedAnswer: question.acceptedAnswer
        ? {
            ...question.acceptedAnswer,
            text: typeof question.acceptedAnswer.text === "string"
              ? question.acceptedAnswer.text.replace(/\s+/g, " ").replace(/\s+\d+(?=$)/, "").trim()
              : question.acceptedAnswer.text,
          }
        : question.acceptedAnswer,
    })),
  });
}

function enhanceWebpage(node: JsonObject, slug: string): JsonObject {
  const meta = getMeta(slug);
  const citations = extractCitations(getPage(slug).html);
  const type = node["@type"];
  const types = Array.isArray(type) ? type : [type];
  const out: JsonObject = {
    ...node,
    url: pageUrl(slug),
    name: meta?.title.replace(/ \| [^|]*$/, "") ?? node.name,
    description: meta?.description ?? node.description,
    inLanguage: "en-IN",
    isPartOf: ref(IDS.website),
    publisher: ref(IDS.organization),
    dateModified: markdownField(slug, "last_updated") ?? node.dateModified,
    primaryImageOfPage: slug === "dr-rahul-reddy" ? ref(PHOTO_ID) : imageObject(abs(ogImagePath(slug))),
    isAccessibleForFree: true,
    reviewedBy: ref(IDS.physician),
  };
  if (types.includes("MedicalWebPage")) {
    out.author = ref(IDS.organization);
    out.lastReviewed = node.lastReviewed ?? MEDICAL_REVIEW_DATE;
    out.audience = { "@type": "MedicalAudience", audienceType: "Patient" };
    out.specialty = "https://schema.org/Urologic";
    if (citations.length) out.citation = citations;
  }
  if (slug === "index") {
    out.about = [ref(IDS.clinic), ref(IDS.physician)];
    out.mainEntity = ref(IDS.clinic);
  }
  if (slug === "dr-rahul-reddy") out.mainEntity = ref(IDS.physician);
  if (slug === "contact" || slug === "clinic-and-visit" || slug === "faq") out.about = ref(IDS.clinic);
  return compact(out);
}

function service(name: string, url: string, type = "MedicalProcedure"): JsonObject {
  return { "@type": type, name, url: abs(url) };
}

const SERVICES = [
  service("Male infertility evaluation", "/male-infertility/", "MedicalTest"),
  service("Semen analysis", "/semen-analysis/", "MedicalTest"),
  service("Sperm DNA fragmentation testing", "/andrology-lab/", "MedicalTest"),
  service("Couple fertility evaluation", "/couple-fertility-evaluation/", "MedicalTest"),
  service("Microsurgical varicocelectomy", "/varicocele-treatment/"),
  service("Surgical sperm retrieval", "/azoospermia-sperm-retrieval/"),
  service("Penile Doppler ultrasound", "/erectile-dysfunction-penile-doppler/", "MedicalTest"),
  service("Penile prosthesis implantation", "/penile-implants/"),
  service("Stapler circumcision", "/stapler-circumcision/"),
  service("Preputioplasty", "/cosmetic-circumcision-preputioplasty/"),
  service("Sperm cryopreservation", "/sperm-banking/", "MedicalProcedure"),
  service("Low-intensity shockwave therapy", "/shockwave-therapy/"),
  service("Platelet-rich plasma injection", "/prp-p-shot/"),
  service("Pelvic floor magnetic stimulation therapy", "/pelvic-floor-therapy/"),
  service("Microsurgical denervation of the spermatic cord", "/testicular-pain-clinic/"),
  service("Hydrocelectomy", "/hydrocele-surgery/"),
  service("Inguinal hernia repair with mesh", "/inguinal-hernia-surgery/"),
  service("Testicular prosthesis implantation", "/testicular-implants/"),
];

export function websiteNode(): JsonObject {
  return {
    "@type": "WebSite",
    "@id": IDS.website,
    url: abs("/"),
    name: site.brand,
    alternateName: site.tradeName,
    description: "Andrology, male fertility, sexual health and microsurgery care in Jubilee Hills, Hyderabad.",
    inLanguage: "en-IN",
    publisher: ref(IDS.organization),
    creator: ref(AGENCY_ID),
    about: [ref(IDS.clinic), ref(IDS.physician)],
  };
}

export function agencyNode(): JsonObject {
  return {
    "@type": "Organization",
    "@id": AGENCY_ID,
    name: site.agency.name,
    url: site.agency.url,
  };
}

export function organizationNode(): JsonObject {
  return compact({
    "@type": "Organization",
    "@id": IDS.organization,
    name: site.tradeName,
    alternateName: site.brand,
    legalName: site.legalName,
    identifier: [
      {
        "@type": "PropertyValue",
        propertyID: "Corporate Identity Number (CIN)",
        value: site.corporate.cin,
      },
      {
        "@type": "PropertyValue",
        propertyID: "Company Number",
        value: site.corporate.companyNumber,
      },
    ],
    url: abs("/"),
    description: `${site.tradeName} is an andrology and men's health clinic in Jubilee Hills, Hyderabad, founded in ${site.since} by Dr. G. Rahul Reddy and operated by ${site.legalName}.`,
    logo: imageObject(abs("/images/brand/androcare-logo.png"), 512, 512),
    founder: ref(IDS.physician),
    foundingDate: site.since,
    telephone: site.phones[0].e164,
    email: site.email,
    address,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phones[0].e164,
      email: site.email,
      contactType: "appointments",
      availableLanguage: site.languages,
      areaServed: "IN",
    },
    ...(organizationProfileUrls.length ? { sameAs: organizationProfileUrls } : {}),
  });
}

export function clinicNode(): JsonObject {
  return compact({
    "@type": ["MedicalClinic", "LocalBusiness"],
    "@id": IDS.clinic,
    name: site.tradeName,
    alternateName: site.brand,
    legalName: site.legalName,
    url: abs("/"),
    description: "Appointment-based andrology and men's health clinic with an in-house andrology laboratory in Jubilee Hills, Hyderabad.",
    image: abs("/images/clinic/androcare-entrance.jpg"),
    logo: abs("/images/brand/androcare-logo.png"),
    telephone: site.phones[0].e164,
    email: site.email,
    address,
    geo,
    openingHours: "Mo-Sa 08:00-18:00",
    openingHoursSpecification,
    medicalSpecialty: "https://schema.org/Urologic",
    foundingDate: site.since,
    founder: ref(IDS.physician),
    employee: ref(IDS.physician),
    parentOrganization: ref(IDS.organization),
    isAcceptingNewPatients: true,
    award: CLINIC_AWARDS,
    knowsLanguage: ["en", "te"],
    areaServed: AREA_SERVED,
    hasMap: site.profiles.googleBusiness,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phones[0].e164,
      email: site.email,
      contactType: "appointments",
      availableLanguage: site.languages,
      areaServed: "IN",
    },
    availableService: SERVICES,
    knowsAbout: [
      "Andrology",
      "Male infertility",
      "Sexual health",
      "Microsurgical varicocelectomy",
      "Surgical sperm retrieval",
      "Erectile dysfunction",
      "Penile implants",
      "Circumcision",
      "Testosterone deficiency",
      "Sperm banking",
      "Semen analysis",
    ],
    department: {
      "@type": "DiagnosticLab",
      "@id": IDS.lab,
      name: "Androcare Andrology Laboratory",
      url: abs("/andrology-lab/"),
      address,
      telephone: site.phones[0].e164,
      image: abs("/images/clinic/androcare-entrance.jpg"),
      availableTest: [
        { "@type": "MedicalTest", name: "Semen analysis", url: abs("/semen-analysis/") },
        { "@type": "MedicalTest", name: "Sperm DNA fragmentation test", url: abs("/andrology-lab/") },
      ],
    },
    ...(organizationProfileUrls.length ? { sameAs: organizationProfileUrls } : {}),
  });
}

function legacyNodeById(slug: string, id: string): JsonObject | undefined {
  return legacyNodes(slug).find((node) => node["@id"] === id);
}

export function physicianNode(): JsonObject {
  const legacy = legacyNodeById("index", IDS.physician) ?? {};
  const physicianAwards = Array.isArray(legacy.award) ? legacy.award.filter((award: string) => !CLINIC_AWARDS.includes(award)) : legacy.award;
  return compact({
    ...legacy,
    award: physicianAwards,
    "@type": ["Physician", "Person"],
    "@id": IDS.physician,
    name: site.person[0].name,
    alternateName: site.person[0].fullName,
    honorificPrefix: "Dr.",
    honorificSuffix: site.person[0].qualifications,
    jobTitle: site.person[0].title,
    url: abs("/dr-rahul-reddy/"),
    image: {
      "@type": "ImageObject",
      "@id": PHOTO_ID,
      url: abs(DOCTOR_PHOTO.src),
      contentUrl: abs(DOCTOR_PHOTO.src),
      width: DOCTOR_PHOTO.width,
      height: DOCTOR_PHOTO.height,
      caption: DOCTOR_PHOTO.caption,
    },
    medicalSpecialty: "https://schema.org/Surgical",
    worksFor: ref(IDS.clinic),
    workLocation: ref(IDS.clinic),
    address,
    telephone: site.phones[0].e164,
    areaServed: AREA_SERVED,
    knowsLanguage: site.person[0].languages,
    identifier: {
      "@type": "PropertyValue",
      propertyID: "Telangana State Medical Council Registration",
      value: site.person[0].registrationNumber,
    },
    ...(physicianProfileUrls.length ? { sameAs: physicianProfileUrls } : {}),
  });
}

function isWebpageNode(node: JsonObject): boolean {
  return typeof node["@id"] === "string" && node["@id"].endsWith("#webpage");
}

function isEntityNode(node: JsonObject): boolean {
  return Boolean(entityKind(node["@type"]));
}

function isSitewideNode(node: JsonObject): boolean {
  const type = node["@type"];
  const types = Array.isArray(type) ? type : [type];
  return types.includes("WebSite") || types.includes("Organization") || node["@id"] === IDS.clinic || node["@id"] === IDS.physician;
}

function dedupeById(nodes: JsonObject[]): JsonObject[] {
  const out: JsonObject[] = [];
  const seen = new Set<string>();
  for (const node of nodes) {
    const id = typeof node["@id"] === "string" ? node["@id"] : "";
    if (id && seen.has(id)) continue;
    if (id) seen.add(id);
    out.push(node);
  }
  return out;
}

export function buildSchemaGraph(slug: string): JsonObject {
  const original = legacyNodes(slug);
  const idMap = new Map<string, string>();
  for (const node of original) {
    if (!isEntityNode(node)) continue;
    const kind = entityKind(node["@type"]);
    if (kind && typeof node.name === "string" && typeof node["@id"] === "string") {
      idMap.set(node["@id"], semanticEntityId(kind, node.name));
    }
  }

  const rewritten = original.map((node) => rewriteIds(node, idMap));
  const local = rewritten.filter((node) => !isSitewideNode(node));
  const webpage = local.find(isWebpageNode);
  const breadcrumb = local.find((node) => typeof node["@id"] === "string" && node["@id"].endsWith("#breadcrumb"));
  const entities = local.filter(isEntityNode).map((node) => enhanceEntity(node, slug));
  const faqs = local.filter((node) => node["@type"] === "FAQPage").map((node) => enhanceFaq(node, slug));
  const others = local.filter((node) => node !== webpage && node !== breadcrumb && !isEntityNode(node) && node["@type"] !== "FAQPage");

  const graphNodes = dedupeById([
    websiteNode(),
    organizationNode(),
    agencyNode(),
    webpage ? enhanceWebpage(webpage, slug) : undefined,
    breadcrumb,
    clinicNode(),
    physicianNode(),
    ...entities,
    ...others,
    ...faqs,
  ].filter(Boolean) as JsonObject[]);

  return {
    "@context": "https://schema.org",
    "@graph": graphNodes,
  };
}
