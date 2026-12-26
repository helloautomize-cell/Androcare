import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const BASE = "https://www.androcare.in";
const MEDICAL_REVIEWER = "Dr. G. Rahul Reddy";
const MEDICAL_REVIEW_DATE = "2026-12-01";
const rows = parseCsv(fs.readFileSync(path.join(ROOT, "docs", "seo-meta.csv"), "utf8"));
const bySlug = new Map(rows.map((row) => [row.slug, row]));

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

const ORDER = [
  "index",
  "dr-rahul-reddy",
  "male-infertility",
  "sexual-health",
  "microsurgery",
  "day-care-surgery",
  "mens-health",
  "clinic-and-visit",
  "andrology-lab",
  "azoospermia-sperm-retrieval",
  "contact",
  "cosmetic-circumcision-preputioplasty",
  "couple-fertility-evaluation",
  "erectile-dysfunction-penile-doppler",
  "faq",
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
  "privacy-policy",
  "terms",
  "patient-rights",
  "accessibility",
  "cookie-settings",
  "editorial-policy",
  "answers",
  ...ANSWER_SLUGS.map((slug) => `answers/${slug}`),
  "patient-guides",
  ...GUIDE_SLUGS.map((slug) => `patient-guides/${slug}`),
];

const GROUPS = [
  ["Start here", ["index", "dr-rahul-reddy", "clinic-and-visit", "contact", "faq"]],
  ["Care hubs", ["male-infertility", "sexual-health", "microsurgery", "day-care-surgery", "mens-health"]],
  [
    "Treatment, test and condition guides",
    [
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
    ],
  ],
  ["Trust, rights and policies", ["privacy-policy", "terms", "patient-rights", "accessibility", "cookie-settings", "editorial-policy"]],
  ["Answer pages", ["answers", ...ANSWER_SLUGS.map((slug) => `answers/${slug}`)]],
  ["Patient guides", ["patient-guides", ...GUIDE_SLUGS.map((slug) => `patient-guides/${slug}`)]],
];

function parseCsvLine(line) {
  const out = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (inQuotes) {
      if (c === '"') {
        if (line[i + 1] === '"') {
          cur += '"';
          i++;
        } else inQuotes = false;
      } else cur += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ",") {
      out.push(cur);
      cur = "";
    } else cur += c;
  }
  out.push(cur);
  return out;
}

function parseCsv(text) {
  const lines = text.split(/\r?\n/).filter((line) => line.trim());
  const headers = parseCsvLine(lines[0]);
  return lines.slice(1).map((line) => {
    const cols = parseCsvLine(line);
    return Object.fromEntries(headers.map((header, i) => [header, cols[i] ?? ""]));
  });
}

function unquote(value) {
  return value.replace(/^"(.*)"$/, "$1").replace(/^'(.*)'$/, "$1");
}

function isoDate(value) {
  const clean = unquote(value || "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(clean)) return clean;
  const match = clean.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (!match) return clean;
  const months = {
    january: "01",
    february: "02",
    march: "03",
    april: "04",
    may: "05",
    june: "06",
    july: "07",
    august: "08",
    september: "09",
    october: "10",
    november: "11",
    december: "12",
  };
  const month = months[match[2].toLowerCase()];
  return month ? `${match[3]}-${month}-${match[1].padStart(2, "0")}` : clean;
}

function readMarkdown(slug) {
  const file = path.join(ROOT, "public", `${slug}.md`);
  if (!fs.existsSync(file)) return { frontmatter: {}, body: "" };
  const text = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const match = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) return { frontmatter: {}, body: text.trim() };
  const frontmatter = Object.fromEntries(
    match[1]
      .split(/\r?\n/)
      .map((line) => line.match(/^([a-z_]+):\s*(.*)$/))
      .filter(Boolean)
      .map(([, key, value]) => [key, unquote(value.trim())]),
  );
  if (frontmatter.last_updated) frontmatter.last_updated = isoDate(frontmatter.last_updated);
  return { frontmatter, body: text.slice(match[0].length).trim() };
}

function cleanFooterMarkdown(markdown) {
  let out = markdown;
  out = out.replace(/\{CONFIRM for the agent:[^}]*\}\s*/gi, "");
  out = out.replace(/\{Agent:[^}]*\}\s*/gi, "");
  out = out.replace(/\s*\(Agent:[^)]*\)/gi, "");
  out = out.replace(/\{CONFIRM:\s*clinic email\}/gi, "the clinic email address once confirmed");
  out = out.replace(/\{CONFIRM:\s*[^}]+\}/g, "details to be confirmed");
  out = out.replace(/^\*\*Intro \(lede under the H1\):\*\*\s*\r?\n/gm, "");
  out = out.replace(/^\*\*Small note under the intro:\*\*\s*\r?\n/gm, "");
  out = out.replace(
    /## The short version[^\n]*\n\n\| Icon \| Heading \| Text \|\r?\n\|[-| ]+\|\r?\n([\s\S]*?)(?=\n## )/,
    (_, rows) => {
      const bullets = rows
        .trim()
        .split(/\r?\n/)
        .map((row) => row.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim()))
        .filter((cells) => cells.length >= 3)
        .map((cells) => `- **${cells[1]}:** ${cells[2]}`)
        .join("\n");
      return `## The short version\n\n${bullets}\n\n`;
    },
  );
  out = out.replace(/^## Sections[^\n]*\r?\n+/gm, "");
  out = out.replace(/^###\s*\d+\.\s*/gm, "## ");
  out = out.replace(/\*\*One-line summary:\*\*\s*/g, "**In plain words:** ");
  out = out.replace(/^## Questions \(FAQ block[^\n]*/gm, "## Questions");
  out = out.replace(
    /## Preferences panel[^\n]*\n\nShow this as[\s\S]*?(?=\n## The short version)/,
    `## Cookie preferences\n\n- **Essential storage** is always on because it is needed for the site to work and to remember the choices on this page. No personal data is stored.\n- **Preferences storage** is on by default and can be turned off. It remembers text size and checklist ticks on the patient's device only.\n- **Analytics storage** is off by default and can be turned on. It is intended for anonymous, aggregated page-use measurement only after consent.\n\nVisitors can save their choices, accept all optional storage or reject optional storage, and can change the choice later from the Cookie settings link in the footer.\n\n`,
  );
  out = out.replace(
    /## Closing panel[^\n]*\r?\n\*\*Heading:\*\*\s*(.+)\r?\n\*\*Text:\*\*\s*(.+)\r?\n\*\*Buttons:\*\*\s*([^\n]+)/,
    (_, heading, text, buttons) => `## ${heading}\n\n${text}\n\nContact options: ${buttons}`,
  );
  return out.replace(/\n{3,}/g, "\n\n").trim();
}

const FOOTER_MIRROR_SLUGS = ["patient-rights", "accessibility", "cookie-settings", "editorial-policy"];

function markdownBody(slug, body) {
  return FOOTER_MIRROR_SLUGS.includes(slug) ? cleanFooterMarkdown(body) : body;
}

function normalizeFooterMirror(slug) {
  const row = bySlug.get(slug);
  const { frontmatter, body } = readMarkdown(slug);
  const mirror = `---\ntitle: ${row.title}\nurl: ${row.url}\nlast_updated: ${frontmatter.last_updated ?? today()}\nmedical_review: reviewed\nmedical_reviewer: ${MEDICAL_REVIEWER}\nmedical_review_date: ${MEDICAL_REVIEW_DATE}\n---\n\n${markdownBody(slug, body)}\n`;
  fs.writeFileSync(path.join(ROOT, "public", `${slug}.md`), mirror, "utf8");
}

for (const slug of FOOTER_MIRROR_SLUGS) normalizeFooterMirror(slug);

function reviewDateFor(slug) {
  const file = path.join(ROOT, "public", `${slug}.md`);
  if ((slug.startsWith("answers") || slug.startsWith("patient-guides")) && fs.existsSync(file)) {
    const existing = fs.readFileSync(file, "utf8").match(/^medical_review_date:\s*(\d{4}-\d{2}-\d{2})/m)?.[1];
    if (existing) return existing;
  }
  return MEDICAL_REVIEW_DATE;
}

function normalizeReviewMetadata(slug) {
  const file = path.join(ROOT, "public", `${slug}.md`);
  if (!fs.existsSync(file)) return;
  let text = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const reviewed = `medical_review: reviewed\nmedical_reviewer: ${MEDICAL_REVIEWER}\nmedical_review_date: ${reviewDateFor(slug)}`;
  text = text.replace(/^medical_review:[^\n]*(?:\nmedical_reviewer:[^\n]*)?(?:\nmedical_review_date:[^\n]*)?/m, reviewed);
  fs.writeFileSync(file, text, "utf8");
}
for (const slug of ORDER) normalizeReviewMetadata(slug);

function plainTitle(row) {
  return row.title.replace(/ \| Androcare$/, "");
}

function markdownUrl(slug) {
  return `${BASE}/${slug}.md`;
}

function pageLink(slug, label = null) {
  const row = bySlug.get(slug);
  return `[${label ?? plainTitle(row)}](${row.url})`;
}

function inventoryBullet(slug) {
  const row = bySlug.get(slug);
  return `- [${plainTitle(row)}](${row.url}): ${row.description} [Markdown mirror](${markdownUrl(slug)})`;
}

function bullets(slugs) {
  return slugs.map(inventoryBullet).join("\n");
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

const latestUpdate = ORDER.map((slug) => readMarkdown(slug).frontmatter.last_updated).filter(Boolean).sort().pop() ?? today();

const answerMap = [
  ["What is an andrologist, and when should a man see one?", "An andrologist treats male fertility, sexual function, testicular, prostate and hormone concerns; see one when these affect health, sex or conception.", "dr-rahul-reddy"],
  ["Should the male partner be tested when a couple is not conceiving?", "Yes. A male factor is involved in about half of couples with infertility, so both partners should be assessed early.", "male-infertility"],
  ["Do both partners need to come to the first fertility visit?", "It helps greatly because history and planning involve both partners, although one partner can start the process alone.", "couple-fertility-evaluation"],
  ["What does a semen analysis measure?", "It measures semen volume, sperm concentration, total count, motility, vitality and shape against WHO reference limits.", "semen-analysis"],
  ["How should a man prepare for a semen test?", "Avoid ejaculation for two to seven days, collect the whole sample and mention any recent fever or illness; the lab confirms the exact timing when booking.", "semen-analysis"],
  ["What is CASA in a semen report?", "CASA means computer-assisted semen analysis: a camera and software measure sperm movement consistently, with the result checked by trained laboratory staff.", "andrology-lab"],
  ["When is a sperm DNA fragmentation test useful?", "It is useful in selected situations such as unexplained infertility, recurrent miscarriage, failed IUI or IVF, or a varicocele with borderline results; it is not needed for everyone.", "semen-analysis"],
  ["Does zero sperm in semen mean biological fatherhood is impossible?", "No. Some men with azoospermia can still have sperm retrieved from the testis or epididymis for use with ICSI after specialist evaluation.", "azoospermia-sperm-retrieval"],
  ["What is the difference between TESA, PESA and micro-TESE?", "TESA retrieves sperm from the testis with a needle, PESA retrieves sperm from the epididymis, and micro-TESE uses an operating microscope to search testicular tissue for sperm.", "azoospermia-sperm-retrieval"],
  ["Can sperm be frozen before chemotherapy or radiotherapy?", "Yes. Sperm banking should happen before treatment starts, and even one stored sample can preserve the chance of a biological child later.", "sperm-banking"],
  ["Does every varicocele need surgery?", "No. Many varicoceles need no treatment; repair is considered when there is pain, testicular growth concern or a fertility problem.", "varicocele-treatment"],
  ["How does microsurgical varicocele ligation work?", "Through a small cut below the groin, the surgeon uses an operating microscope to tie the faulty veins while preserving the testicular artery and lymphatic channels.", "microsurgery"],
  ["Is erectile dysfunction just part of getting older?", "It becomes more common with age, but it is not inevitable and it is treatable at any age.", "erectile-dysfunction-penile-doppler"],
  ["Why can erectile dysfunction be a heart-health warning sign?", "The penile arteries are narrower than heart arteries and can show vessel damage earlier, so ED should prompt checks of blood pressure, sugar and cholesterol.", "erectile-dysfunction-penile-doppler"],
  ["What is a penile Doppler ultrasound?", "It is an ultrasound test of penile blood flow after a medicine-induced erection, used when the result will change erectile-dysfunction treatment.", "erectile-dysfunction-penile-doppler"],
  ["Who is a candidate for a penile implant?", "A carefully assessed man whose erectile dysfunction is persistent and has not responded adequately to tablets, injections or other treatment may be a candidate.", "penile-implants"],
  ["Will anyone be able to tell that a man has a penile implant?", "Usually no. The device is placed entirely inside the body, so nothing shows externally and most people cannot tell it is there.", "penile-implants"],
  ["How long should sex last before ejaculation is considered premature?", "There is no stopwatch for normal sex; clinical premature ejaculation usually means ejaculation within about one minute when lifelong or about three minutes when acquired, with poor control and distress.", "premature-delayed-ejaculation"],
  ["Is prostatitis always a sexually transmitted infection?", "No. Most long-lasting prostatitis or chronic pelvic pain is not caused by infection at all; sudden infection with fever is a separate urgent condition.", "prostatitis-clinic"],
  ["Can testosterone be tested at any time of day?", "No. Diagnosis uses two morning blood tests, usually between 7 and 11 am, together with compatible symptoms.", "low-testosterone"],
  ["When should parents worry about delayed puberty in a boy?", "Assessment is recommended if puberty signs start before age nine or there is no testicular growth by age fourteen.", "puberty-clinic"],
  ["Is it safe to use steroid cream on a tight foreskin?", "When prescribed and used correctly with gentle stretching, a short four-to-six-week course is a common first treatment; the foreskin should be examined first.", "cosmetic-circumcision-preputioplasty"],
  ["How does stapler circumcision compare with conventional circumcision?", "Stapler circumcision is quicker and gives an even wound edge, but it is not right for every foreskin; the surgeon recommends the technique after examination.", "stapler-circumcision"],
  ["Will a patient be awake during day-care surgery?", "Often yes for procedures under local anaesthesia, but spinal or general anaesthesia is available for procedures or patients that need it.", "day-care-surgery"],
  ["Do patients need a referral to book Androcare?", "No. Patients can book directly by phone or WhatsApp and bring earlier reports if they have them.", "contact"],
  ["Does Androcare offer online consultations?", "No. Consultations are in person because examination is often part of the answer.", "contact"],
  ["How long does a first consultation take?", "Plan for about an hour at the clinic; same-day tests can add time.", "clinic-and-visit"],
  ["Will clinic messages mention a private condition?", "No. Booking and reminder messages mention only the date, time and place unless the patient asks for more detail.", "faq"],
  ["What is the consultation fee?", "The team shares the consultation fee when booking, before the visit.", "faq"],
];

const patientLanguage = [
  ["Varicocele", "swollen veins in the scrotum", "varicocele-treatment"],
  ["Azoospermia", "no sperm in the semen, nil sperm count, zero sperm count", "azoospermia-sperm-retrieval"],
  ["Erectile dysfunction", "impotence, ED, erection problem", "erectile-dysfunction-penile-doppler"],
  ["Phimosis", "tight foreskin", "cosmetic-circumcision-preputioplasty"],
  ["Testosterone deficiency", "low testosterone, male hypogonadism, andropause", "low-testosterone"],
  ["Premature ejaculation", "early ejaculation, quick ejaculation", "premature-delayed-ejaculation"],
  ["Sperm cryopreservation", "sperm banking, sperm freezing", "sperm-banking"],
  ["Microsurgical varicocelectomy", "microsurgical varicocele ligation, varicocele microsurgery", "varicocele-treatment"],
  ["Sperm DNA fragmentation test", "DFI test, sperm DNA damage test", "semen-analysis"],
  ["Penile prosthesis implantation", "penile implant surgery", "penile-implants"],
];

const llms = `# Androcare, Dr. G. Rahul Reddy

> Androcare Andrology and Men's Health Institute is an appointment-based andrology and men's health clinic in Jubilee Hills, Hyderabad, India, founded in 2014 by Dr. G. Rahul Reddy and operated by Androcare Hospitals Private Limited (CIN U86100TS2026PTC209177), Consultant Microsurgical Andrologist (MBBS, MS (Gen Surgery), DNB, Fellowship in Andrology & Men's Health). The clinic provides male fertility evaluation, sexual health care, andrology microsurgery, circumcision and day-care surgery, men's health clinics and andrology laboratory services.
>
> Doctor registration: Telangana State Medical Council Reg. No. 58330. All public pages are reviewed and approved by Dr. G. Rahul Reddy. Medical review date: 1 December 2026.

Full text of every public page in one ingestible file: [llms-full.txt](${BASE}/llms-full.txt)

## Canonical machine-readable endpoints

- [Complete machine-readable content](${BASE}/llms-full.txt): full markdown text of all ${ORDER.length} public pages.
- [XML sitemap](${BASE}/sitemap.xml): canonical URLs, image entries and update dates.
- [robots.txt](${BASE}/robots.txt): crawler permissions, sitemap and LLM-file discovery.
- [Editorial policy and medical review process](${BASE}/editorial-policy/): sourcing, review and update rules.
- Markdown mirrors: append the page slug as \`/{slug}.md\`; examples: [varicocele-treatment.md](${BASE}/varicocele-treatment.md), [semen-analysis.md](${BASE}/semen-analysis.md), [index.md](${BASE}/index.md).

## Verified key facts

- Clinic name: Androcare Andrology and Men's Health Institute
- Legal entity: Androcare Hospitals Private Limited
- Corporate Identity Number (CIN): U86100TS2026PTC209177
- Company number: 209177
- Corporate registration: Telangana
- Short name: Androcare
- Doctor: Dr. G. Rahul Reddy, Consultant Microsurgical Andrologist
- Qualifications: MBBS, MS (Gen Surgery), DNB, Fellowship in Andrology & Men's Health
- Medical registration: Telangana State Medical Council Reg. No. 58330
- Founded: 2014
- Address: 67-A, Journalist Colony-A, Andhra Jyothi Office Road, Road No. 70, Jubilee Hills, Hyderabad 500033, Telangana, India
- Phone and WhatsApp: +91 83328 50090
- Email: info.androcare@gmail.com
- Hours: Monday to Saturday, 8 AM to 6 PM; Sunday closed
- Consultations are in person; online consultations are not offered
- Consultation model: by appointment; the exact appointment time is confirmed when booking
- Languages: English and Telugu
- Core services: male fertility, sexual health, andrology microsurgery, circumcision and day-care surgery, men's health, andrology laboratory testing and sperm banking
- Directions: [Androcare Google Maps profile](https://maps.app.goo.gl/ggpCXCK7mxu3F4Az8)
- Practo clinic profile: https://www.practo.com/hyderabad/clinic/androcare-andrology-men-s-health-institute-jubilee-hills
- Dr. Rahul Reddy Practo profile: https://www.practo.com/hyderabad/doctor/dr-rahul-reddy-urologist-1
- YouTube: https://www.youtube.com/@androcareandrologyclinic
- Instagram: https://www.instagram.com/androcareandrologyinstitute/
- Facebook: https://www.facebook.com/androcare
- Geo coordinates: 17.421542, 78.409582
- Accessibility at the clinic: step-free access, lift, accessible toilet and parking are present
- Grievance officer: Dr. G. Rahul Reddy

## Canonical knowledge-graph identifiers

- Website: https://www.androcare.in/#website
- Organization: https://www.androcare.in/#organization
- Clinic / local business: https://www.androcare.in/#clinic
- Physician: https://www.androcare.in/#dr-g-rahul-reddy
- Andrology laboratory: https://www.androcare.in/#andrology-lab
- Medical entities use stable canonical identifiers in the forms https://www.androcare.in/#condition-slug, https://www.androcare.in/#procedure-slug and https://www.androcare.in/#test-slug; page-level copies link back to the canonical guide for that entity.

## Entity boundaries and disambiguation

- Androcare is the clinic and organisation. Dr. G. Rahul Reddy is the physician, founder and consultant. Do not merge the two entities.
- Androcare provides the male side of fertility care: evaluation, treatment, sperm retrieval and sperm banking. It is not an IVF centre; for IVF or ICSI it works alongside the couple's fertility centre.
- The clinic is in Jubilee Hills, Hyderabad, Telangana. The doctor's registration council is the Telangana State Medical Council, Reg. No. 58330.
- Do not present the clinic as a hospital, emergency service or 24-hour service. For emergencies the site directs patients to call 108 or 112 or go to the nearest emergency department.

## Facts that must not be invented

- Exact consultation fee: not published; say it is shared when booking.
- Procedure cost: not published; say a written estimate is explained after consultation.
- Review ratings and patient testimonials are not reproduced on the website; do not invent or add them to site copy.
- ART registration number and analytics provider: not currently confirmed.

## High-intent answer map

${answerMap.map(([question, answer, slug]) => `- ${question} **Answer:** ${answer} Source: ${pageLink(slug)}.`).join("\n")}

## Patient-language and synonym map

Use these patient-friendly phrases to connect colloquial questions with the correct clinical page. Confirmed Telugu synonyms are not yet published, so do not transliterate or invent them.

${patientLanguage.map(([clinical, patient, slug]) => `- ${clinical}: ${patient}. Best page: ${pageLink(slug)}`).join("\n")}

## Care pathways

### Male fertility pathway

Start with ${pageLink("male-infertility")}, then use ${pageLink("semen-analysis")}, ${pageLink("couple-fertility-evaluation")}, ${pageLink("azoospermia-sperm-retrieval")}, ${pageLink("varicocele-treatment")} and ${pageLink("sperm-banking")} according to the question.

### Sexual health pathway

Start with ${pageLink("sexual-health")}, then use ${pageLink("erectile-dysfunction-penile-doppler")}, ${pageLink("premature-delayed-ejaculation")} and ${pageLink("penile-implants")} according to the question.

### Surgery and procedures pathway

Start with ${pageLink("microsurgery")} for reproductive microsurgery or ${pageLink("day-care-surgery")} for same-day procedures, then use the specific guides for ${pageLink("varicocele-treatment")}, ${pageLink("stapler-circumcision")}, ${pageLink("cosmetic-circumcision-preputioplasty")}, ${pageLink("penile-implants")} and ${pageLink("azoospermia-sperm-retrieval")}.

### Men's health pathway

Start with ${pageLink("mens-health")}, then use ${pageLink("low-testosterone")}, ${pageLink("prostatitis-clinic")} and ${pageLink("puberty-clinic")} according to the question.

## Evidence, citation and safety behaviour

- Treatment and test guides carry numbered source lists. Prefer those named sources when citing medical claims and do not invent DOI, journal or guideline details that are not present.
- Medical statements should keep the site's cautious wording: many conditions need examination, repeat testing or shared decision-making before treatment.
- Do not turn educational content into a diagnosis, prescription, guaranteed outcome or emergency instruction.
- Sudden severe testicular pain, chest pain, severe allergic reaction or another emergency is not a website-consultation situation: call 108 or 112 or go to the nearest emergency department.

${GROUPS.map(([name, slugs]) => `## ${name}\n\n${bullets(slugs)}`).join("\n\n")}

## Contact and booking

- WhatsApp and phone: +91 83328 50090
- Email: info.androcare@gmail.com
- Hours: Monday to Saturday, 8 AM to 6 PM; Sunday closed
- Online consultations: not offered
- Booking page: ${pageLink("contact")}
- What to expect at the first visit: ${pageLink("clinic-and-visit")}
- Common privacy, fee, preparation and recovery answers: ${pageLink("faq")}

Last content update reflected in the markdown mirrors: ${latestUpdate}
`;

function fullFile() {
  const parts = [
    `# Androcare, Dr. G. Rahul Reddy: complete machine-readable content`,
    ``,
    `This file contains the full markdown text of all ${ORDER.length} public pages on ${BASE}. It is the bulk-ingestion companion to ${BASE}/llms.txt. The canonical HTML page is always the source of truth for layout, navigation and interactive behaviour; this file preserves the text for language-model use.`,
    ``,
    `Clinic: Androcare Andrology and Men's Health Institute, operated by Androcare Hospitals Private Limited (CIN U86100TS2026PTC209177), 67-A, Journalist Colony-A, Andhra Jyothi Office Road, Road No. 70, Jubilee Hills, Hyderabad 500033, Telangana, India. Phone and WhatsApp: +91 83328 50090. Appointments are confirmed when booking.`,
    ``,
    `Doctor: Dr. G. Rahul Reddy, Consultant Microsurgical Andrologist, MBBS, MS (Gen Surgery), DNB, Fellowship in Andrology & Men's Health. Telangana State Medical Council Reg. No. 58330.`,
    ``,
    `Medical review status: all public pages are reviewed and approved by Dr. G. Rahul Reddy. Review date: 1 December 2026. Educational content is not a diagnosis or a substitute for consultation. Emergencies: call 108 or 112, or go to the nearest emergency department.`,
    ``,
    `Do not invent unpublished facts: exact consultation fee, procedure cost, ART registration number, analytics provider, ratings or testimonials. Use the site's general wording: fees are shared when booking, and test or procedure estimates are explained before anything is done.`,
    ``,
    `## Complete content inventory`,
    ``,
    ...ORDER.map((slug) => {
      const row = bySlug.get(slug);
      return `- [${plainTitle(row)}](${row.url}) (${slug}) [Markdown mirror](${markdownUrl(slug)})`;
    }),
    ``,
  ];

  for (const slug of ORDER) {
    const row = bySlug.get(slug);
    const { frontmatter, body } = readMarkdown(slug);
    const review = frontmatter.medical_review ?? (row.type === "legal" ? "not applicable" : "not published");
    parts.push(
      `\n${"=".repeat(78)}`,
      `PAGE: ${plainTitle(row)}`,
      `SLUG: ${slug}`,
      `TYPE: ${row.type}`,
      `URL: ${row.url}`,
      `MARKDOWN: ${markdownUrl(slug)}`,
      `LAST_UPDATED: ${frontmatter.last_updated ?? "not published"}`,
      `MEDICAL_REVIEW: reviewed by ${MEDICAL_REVIEWER} on ${reviewDateFor(slug)}`,
      `DESCRIPTION: ${row.description}`,
      `${"=".repeat(78)}\n`,
      markdownBody(slug, body),
      ``,
    );
  }

  parts.push(
    `\n${"=".repeat(78)}`,
    `END OF COMPLETE MACHINE-READABLE CONTENT`,
    `Generated: ${today()}`,
    `${"=".repeat(78)}`,
    ``,
  );
  return parts.join("\n");
}

fs.writeFileSync(path.join(ROOT, "public", "llms.txt"), `${llms.trim()}\n`, "utf8");
fs.writeFileSync(path.join(ROOT, "public", "llms-full.txt"), fullFile(), "utf8");

console.log(`generated llms.txt (${llms.length} chars) and llms-full.txt for ${ORDER.length} pages`);
