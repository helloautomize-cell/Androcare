// scripts/build-guides.mjs
// Builds the /patient-guides/ section from the approved long-form content document.
// Usage: node scripts/build-guides.mjs <batch-1-md-path> [batch-2-md-path ...]
// Emits content/pages/patient-guides/*. html/css/js/jsonld, the section index
// content/pages/patient-guides.*, public/patient-guides/*.md and appends rows to
// docs/seo-meta.csv. Routes, nav and sitemap are edited by hand.
//
// Add one later batch without rewriting published pages:
//   node scripts/build-guides.mjs --append <batch-md-path>   (batch 3 onwards, see LATER_BATCHES)
// This writes only that batch and extends the existing index and seo-meta.csv.

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const APPEND = process.argv.includes("--append");
const SOURCES = process.argv.slice(2).filter((a) => a !== "--append");
if (!SOURCES.length || SOURCES.some((src) => !fs.existsSync(src))) {
  console.error("usage: node scripts/build-guides.mjs <batch-1-md-path> [batch-2-md-path ...]");
  process.exit(1);
}

const SECTION = "patient-guides";
const SECTION_LABEL = "Patient guides";
const BASE = "https://www.androcare.in";
const PHONE_E164 = "+918332850090";
const PHONE_DISPLAY = "+91 83328 50090";
const QUALIFICATIONS = "MBBS, MS (Gen Surgery), DNB, Fellowship in Andrology & Men's Health";
const STREET_ADDRESS =
  "67-A, Journalist Colony-A, Andhra Jyothi Office Road, Road No. 70, Jubilee Hills";
const WA_BOOKING =
  "https://wa.me/918332850090?text=Hello%20Androcare%2C%20I%20would%20like%20to%20book%20a%20consultation.";
const REVIEWER_LINE =
  "Medically reviewed by <b>Dr. G. Rahul Reddy</b>, MBBS, MS (Gen Surgery), DNB, Fellowship in Andrology & Men's Health. TSMC Reg. No. 58330.";

const PUBLISH_DATES = {
  A01: "2026-12-01",
  A02: "2026-12-02",
  A03: "2026-12-04",
  A04: "2026-12-05",
  A05: "2026-12-07",
  A06: "2026-12-08",
  A07: "2026-12-10",
  A08: "2026-12-11",
  A09: "2026-12-13",
  A10: "2026-12-14",
  A11: "2026-12-16",
  A12: "2026-12-17",
};
// Batches added with --append. `reviewed` is the approval date, so it is not backdated with the publish date.
const LATER_BATCHES = {
  3: {
    dates: ["01", "03", "05", "07", "09", "11", "12", "14", "16", "18", "20", "22"],
    reviewed: "2026-12-22",
    oldTopics: "male infertility, azoospermia, trying to conceive and erectile dysfunction",
    newTopics: "male infertility, azoospermia, trying to conceive, erectile dysfunction, ejaculation problems and penile health",
    indexDesc: "Plain-language patient guides on male fertility, erections, ejaculation and penile health, reviewed by Dr. G. Rahul Reddy in Hyderabad.",
  },
  4: {
    dates: ["01", "03", "05", "07", "09", "11", "13", "15", "17", "19", "22", "25"],
    reviewed: "2026-12-25",
    oldTopics: "male infertility, azoospermia, trying to conceive, erectile dysfunction, ejaculation problems and penile health",
    newTopics: "male infertility, azoospermia, trying to conceive, erectile dysfunction, ejaculation, penile health, testicular pain and foreskin care",
    indexDesc: "Plain-language patient guides on male fertility, sexual health, testicular pain and foreskin care, reviewed by Dr. G. Rahul Reddy in Hyderabad.",
  },
  5: {
    dates: ["01", "03", "05", "07", "09", "11", "13", "15", "18", "20", "23", "26"],
    reviewed: "2026-12-26",
    oldTopics: "male infertility, azoospermia, trying to conceive, erectile dysfunction, ejaculation, penile health, testicular pain and foreskin care",
    newTopics: "male infertility, azoospermia, trying to conceive, erectile dysfunction, ejaculation, penile, testicular and foreskin health, prostate problems and low testosterone",
    indexDesc: "Plain-language patient guides on male fertility, sexual health, prostate problems and low testosterone, reviewed by Dr. G. Rahul Reddy in Hyderabad.",
  },
};
const APPEND_BATCH = APPEND ? fs.readFileSync(SOURCES[0] ?? "", "utf8").match(/\bBatch\s*(\d+)\b/i)?.[1] : undefined;
const LATER = LATER_BATCHES[APPEND_BATCH];
if (APPEND && (!LATER || SOURCES.length !== 1)) throw new Error("--append takes one approval document for a batch listed in LATER_BATCHES");
const INDEX_DATE = LATER ? LATER.reviewed : PUBLISH_DATES.A12;

const BATCH_ONE_ARTICLES = {
  A01: { cluster: "Male infertility", icon: "flask", crumb: "Male infertility", pillar: true },
  A02: { cluster: "Male infertility", icon: "dna", crumb: "Sperm DNA fragmentation" },
  A03: { cluster: "Male infertility", icon: "sun", crumb: "Heat and sperm" },
  A04: { cluster: "Male infertility", icon: "shield", crumb: "Smoking, alcohol and vaping" },
  A05: { cluster: "Male infertility", icon: "act", crumb: "Illness and sperm count" },
  A06: { cluster: "Male infertility", icon: "drop", crumb: "Weight, diabetes and sperm" },
  A07: { cluster: "Azoospermia", icon: "sperm-retrieval", crumb: "Azoospermia", pillar: true },
  A08: { cluster: "Azoospermia", icon: "route", crumb: "Obstructive azoospermia" },
  A09: { cluster: "Azoospermia", icon: "lab-analysis", crumb: "Non-obstructive azoospermia" },
  A10: { cluster: "Azoospermia", icon: "dna", crumb: "Genetic tests in infertility" },
  A11: { cluster: "Azoospermia", icon: "semen-dna", crumb: "Cryptozoospermia" },
  A12: { cluster: "Azoospermia", icon: "cal", crumb: "Sperm retrieval preparation" },
};

const BATCH_THREE_ARTICLES = {
  A01: { cluster: "Ejaculation and desire", icon: "timer-control", crumb: "Ejaculation problems", pillar: true },
  A02: { cluster: "Ejaculation and desire", icon: "clock", crumb: "Delayed ejaculation" },
  A03: { cluster: "Ejaculation and desire", icon: "route", crumb: "Retrograde ejaculation" },
  A04: { cluster: "Ejaculation and desire", icon: "hormone-low", crumb: "Low sex drive" },
  A05: { cluster: "Ejaculation and desire", icon: "pelvic-shield", crumb: "Painful ejaculation" },
  A06: { cluster: "Ejaculation and desire", icon: "drop", crumb: "Blood in semen" },
  A07: { cluster: "Peyronie's and penile health", icon: "shockwave", crumb: "Peyronie's disease", pillar: true },
  A08: { cluster: "Peyronie's and penile health", icon: "doppler-scan", crumb: "Curved erection" },
  A09: { cluster: "Peyronie's and penile health", icon: "zap", crumb: "Penile fracture" },
  A10: { cluster: "Peyronie's and penile health", icon: "act", crumb: "Priapism" },
  A11: { cluster: "Peyronie's and penile health", icon: "eye", crumb: "Penile rash and bumps" },
  A12: { cluster: "Peyronie's and penile health", icon: "chat", crumb: "Penis size worries" },
};

const BATCH_FOUR_ARTICLES = {
  A01: { cluster: "Testicular pain and lumps", icon: "doppler-scan", crumb: "Testicular pain and lumps", pillar: true },
  A02: { cluster: "Testicular pain and lumps", icon: "zap", crumb: "Testicular torsion" },
  A03: { cluster: "Testicular pain and lumps", icon: "eye", crumb: "Testicular self-exam" },
  A04: { cluster: "Testicular pain and lumps", icon: "lab-analysis", crumb: "Epididymitis and orchitis" },
  A05: { cluster: "Testicular pain and lumps", icon: "growth-up", crumb: "Undescended testis" },
  A06: { cluster: "Testicular pain and lumps", icon: "vein-ligation", crumb: "Varicocele in teenagers" },
  A07: { cluster: "Foreskin and circumcision", icon: "stapler-ring", crumb: "Adult circumcision", pillar: true },
  A08: { cluster: "Foreskin and circumcision", icon: "foreskin-plasty", crumb: "Phimosis" },
  A09: { cluster: "Foreskin and circumcision", icon: "drop", crumb: "Balanitis and diabetes" },
  A10: { cluster: "Foreskin and circumcision", icon: "shield", crumb: "Paraphimosis" },
  A11: { cluster: "Foreskin and circumcision", icon: "cal", crumb: "Circumcision recovery" },
  A12: { cluster: "Foreskin and circumcision", icon: "cut", crumb: "Short frenulum" },
};

const BATCH_FIVE_ARTICLES = {
  A01: { cluster: "Prostate and urinary health", icon: "pelvic-shield", crumb: "Prostate problems after 40", pillar: true },
  A02: { cluster: "Prostate and urinary health", icon: "lab-analysis", crumb: "PSA test" },
  A03: { cluster: "Prostate and urinary health", icon: "pelvic-chair", crumb: "Chronic prostatitis" },
  A04: { cluster: "Prostate and urinary health", icon: "flask", crumb: "Urinary tract infection" },
  A05: { cluster: "Prostate and urinary health", icon: "eye", crumb: "Flexible cystoscopy" },
  A06: { cluster: "Prostate and urinary health", icon: "pill", crumb: "Prostate treatment and sex" },
  A07: { cluster: "Testosterone and hormones", icon: "hormone-low", crumb: "Low testosterone", pillar: true },
  A08: { cluster: "Testosterone and hormones", icon: "semen-dna", crumb: "Testosterone therapy and fertility" },
  A09: { cluster: "Testosterone and hormones", icon: "clock", crumb: "Testosterone testing" },
  A10: { cluster: "Testosterone and hormones", icon: "zap", crumb: "Steroids and supplements" },
  A11: { cluster: "Testosterone and hormones", icon: "growth-up", crumb: "Puberty in boys" },
  A12: { cluster: "Testosterone and hormones", icon: "act", crumb: "Weight, sleep and testosterone" },
};

function articleMeta(batch, id) {
  if (batch === "5") return BATCH_FIVE_ARTICLES[id];
  if (batch === "4") return BATCH_FOUR_ARTICLES[id];
  if (batch === "3") return BATCH_THREE_ARTICLES[id];
  if (batch === "1") return BATCH_ONE_ARTICLES[id];
  if (batch === "2") return ARTICLES[id];
  return undefined;
}

// Service guide each cluster points to for the last related card.
const CLUSTER_HUB = {
  "Prostate and urinary health": ["/prostatitis-clinic/", "Prostatitis and pelvic pain care", "pelvic-shield"],
  "Testosterone and hormones": ["/low-testosterone/", "Low testosterone care", "hormone-low"],
  "Testicular pain and lumps": ["/testicular-pain-clinic/", "Testicular pain care", "doppler-scan"],
  "Foreskin and circumcision": ["/cosmetic-circumcision-preputioplasty/", "Circumcision and preputioplasty", "foreskin-plasty"],
  "Ejaculation and desire": ["/premature-delayed-ejaculation/", "Ejaculation care", "timer-control"],
  "Peyronie's and penile health": ["/sexual-health/", "Sexual health care", "heart"],
  "Male infertility": ["/male-infertility/", "Male infertility care", "flask"],
  "Azoospermia": ["/azoospermia-sperm-retrieval/", "Azoospermia and sperm retrieval", "sperm-retrieval"],
  "Trying to conceive": ["/couple-fertility-evaluation/", "Couple fertility evaluation", "couple-eval"],
  "Erectile dysfunction": ["/erectile-dysfunction-penile-doppler/", "Erectile dysfunction", "doppler-scan"],
};

const CLUSTER_HEADS = {
  "Prostate and urinary health": ["Prostate and urinary health", "Symptoms, tests and treatment after 40."],
  "Testosterone and hormones": ["Testosterone and hormones", "Reliable testing, fertility, puberty and weight."],
  "Testicular pain and lumps": ["Testicular pain and lumps", "Warning signs, causes and what a scan shows."],
  "Foreskin and circumcision": ["Foreskin and circumcision", "Tight foreskin, infections, surgery and healing."],
  "Ejaculation and desire": ["Ejaculation and desire", "Timing, pain, semen changes and low drive."],
  "Peyronie's and penile health": ["Peyronie's and penile health", "Curves, emergencies, skin changes and size."],
  "Male infertility": ["Male infertility", "Causes, tests and treatment options."],
  "Azoospermia": ["Azoospermia", "Zero sperm count, explained step by step."],
  "Trying to conceive": ["Trying to conceive", "From timing to ICSI, step by step."],
  "Erectile dysfunction": ["Erectile dysfunction", "Causes, checks and every treatment."],
};

const KEYPOINT_ICONS = [
  [/sperm|semen|motility|morphology|count/i, "flask"],
  [/time|month|week|day|how long|window|ovulat/i, "clock"],
  [/test|report|scan|doppler|blood/i, "lab-analysis"],
  [/doctor|andrologist|clinic|visit|see/i, "steth"],
  [/surgery|operation|repair|implant|injection/i, "micro"],
  [/baby|father|pregnan|conceiv|fertile|infertil|iui|ivf|icsi|partner|couple/i, "baby"],
  [/heart|\bed\b|erect/i, "heart"],
  [/tablet|pill|medicin|supplement/i, "pill"],
  [/pain|swell|lump|urgent|emergency|risk|fake|online/i, "shield"],
];

const BANNED = [
  /delve/i,
  /navigate the landscape/i,
  /it'?s important to note/i,
  /fast-paced/i,
  /unlock/i,
  /game-?changer/i,
  /comprehensive guide/i,
  /whether you're/i,
  /as an ai/i,
  /in conclusion/i,
];

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function slugify(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function monthName(iso) {
  const m = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const [y, mo, d] = iso.split("-").map(Number);
  return `${d} ${m[mo - 1]} ${y}`;
}

// Article-id links (#A01-#A12) resolve within their own approval batch once slugs are known.
function clean(text, slugs) {
  let out = text
    .replace(/\u2014/g, ", ")
    .replace(/\u2013/g, "-")
    .replace(/\(#A(\d{2})\)/g, (_m, n) => `(/${SECTION}/${slugs[`A${n}`] ?? ""}/)`);
  return out;
}

// ---------- inline markdown -> html ----------
function inline(s, { stripLinks = false } = {}) {
  let t = esc(s);
  if (stripLinks) {
    t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1");
  } else {
    t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label, url) => {
      const ext = /^https?:/i.test(url);
      return `<a href="${url}"${ext ? ' target="_blank" rel="noopener"' : ""}>${label}</a>`;
    });
  }
  t = t.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  t = t.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
  t = t.replace(/`([^`]+)`/g, "<code>$1</code>");
  return t;
}

// ---------- block-level markdown -> html ----------
function blocks(md) {
  const lines = md.split("\n");
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (/^-{3,}\s*$/.test(line)) { i++; continue; }
    if (/^###\s/.test(line)) {
      out.push(`<h3>${inline(line.replace(/^###\s+/, ""))}</h3>`); i++; continue;
    }
    if (/^\|/.test(line)) {
      const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) { rows.push(lines[i]); i++; }
      const cells = (r) => r.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const head = cells(rows[0]);
      const body = rows.slice(1).filter((r) => !/^[\s|:-]+$/.test(r));
      out.push(
        `<table class="sx-tbl"><thead><tr>${head.map((h) => `<th>${inline(h)}</th>`).join("")}</tr></thead><tbody>${body
          .map((r) => `<tr>${cells(r).map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`)
          .join("")}</tbody></table>`
      );
      continue;
    }
    if (/^>\s?/.test(line)) {
      const qlines = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) { qlines.push(lines[i].replace(/^>\s?/, "")); i++; }
      const joined = qlines.filter(Boolean).map((l) => `<p>${inline(l)}</p>`).join("");
      out.push(`<div class="sx-note${/emergency|urgent/i.test(qlines.join(" ")) ? " alert" : ""}">${ic("shield")}<div>${joined}</div></div>`);
      continue;
    }
    if (/^-\s/.test(line)) {
      const items = [];
      while (i < lines.length && /^-\s/.test(lines[i])) { items.push(lines[i].replace(/^-\s+/, "")); i++; }
      out.push(`<ul>${items.map((x) => `<li>${inline(x)}</li>`).join("")}</ul>`);
      continue;
    }
    if (/^\d+\.\s/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) { items.push(lines[i].replace(/^\d+\.\s+/, "")); i++; }
      out.push(`<ol>${items.map((x) => `<li>${inline(x)}</li>`).join("")}</ol>`);
      continue;
    }
    const paras = [line];
    i++;
    while (i < lines.length && lines[i].trim() && !/^(#{1,3}\s|\||>\s?|-\s|\d+\.\s)/.test(lines[i])) {
      paras.push(lines[i]); i++;
    }
    out.push(`<p>${inline(paras.join(" "))}</p>`);
  }
  return out.join("");
}

function splitSections(body) {
  const parts = body.split(/^## /m);
  const intro = parts[0];
  const secs = [];
  for (const p of parts.slice(1)) {
    const nl = p.indexOf("\n");
    secs.push({ title: p.slice(0, nl).trim(), md: p.slice(nl + 1).trim() });
  }
  return { intro, secs };
}

// The sprite holds line icons, which fill solid black unless drawn as strokes.
// Batches 1 and 2 were published without this and are left as they were.
const LINE_ART = ' fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"';

function art(icon, line = false) {
  return `<svg class="sx-art" viewBox="0 0 400 400" aria-hidden="true"><g class="sx-orb"><circle cx="200" cy="200" r="172" fill="none" stroke="#B9D7E1" stroke-width="1.2" stroke-dasharray="3 8"/><circle cx="372" cy="200" r="7" fill="#E3A13A"/><circle cx="28" cy="200" r="5" fill="#2B87A8"/><circle cx="200" cy="28" r="4" fill="#1C6E8A"/></g><circle cx="200" cy="200" r="128" fill="#E3F1F5"/><circle cx="200" cy="200" r="92" fill="#fff" stroke="#E3EAED" stroke-width="2"/><g class="sx-bob"><svg x="140" y="140" width="120" height="120" viewBox="0 0 24 24" style="color:#1C6E8A"${line ? LINE_ART : ""}><use href="#i-${icon}"/></svg></g></svg>`;
}

const ic = (n) => `<svg class="ic"><use href="#i-${n}"/></svg>`;

const warnings = [];

// ---------- parse the approval documents ----------
function parseSource(src, sourceIndex) {
  const raw = fs.readFileSync(src, "utf8").replace(/\r\n/g, "\n");
  const batch = raw.match(/\bBatch\s*(\d+)\b/i)?.[1] ?? String(sourceIndex + 1);
  const chunks = [];
  const chunkRe = /^## Article (\d{2}) \|[^\n]*$/gm;
  const heads = [];
  let m;
  while ((m = chunkRe.exec(raw))) heads.push({ n: +m[1], at: m.index });
  for (let i = 0; i < heads.length; i++) {
    const end = i + 1 < heads.length ? heads[i + 1].at : raw.length;
    chunks.push({ n: heads[i].n, text: raw.slice(heads[i].at, end) });
  }
  if (chunks.length !== 12) warnings.push(`${src}: expected 12 articles, found ${chunks.length}`);

  // First pass: collect slugs so #AXX links can resolve within this batch.
  const seo = {};
  const localSlugs = {};
  for (const ch of chunks) {
    const id = `A${String(ch.n).padStart(2, "0")}`;
    const field = (name) => {
      const line = ch.text.match(new RegExp(`^\\| ${name}[^\\n]*$`, "m"))?.[0];
      if (!line) return "";
      return line.trim().replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim()).slice(1).join(" | ");
    };
    seo[id] = {
      titleTag: field("Title tag"),
      metaDesc: field("Meta description"),
      slug: (field("URL slug").match(/\/([a-z0-9-]+)\//) ?? [])[1] ?? "",
    };
    localSlugs[id] = seo[id].slug;
    ch.id = id;
    ch.localSlugs = localSlugs;
    if (!seo[id].slug) warnings.push(`batch ${batch} ${id}: no URL slug found`);
  }
  return { src, batch, chunks, seo };
}

const documents = SOURCES.map(parseSource);
const articleCount = documents.reduce((sum, doc) => sum + doc.chunks.length, 0);
const presentationBySlug = {};
for (const doc of documents) {
  for (const ch of doc.chunks) {
    const slug = doc.seo[ch.id]?.slug;
    const meta = articleMeta(doc.batch, ch.id);
    if (!meta) warnings.push(`batch ${doc.batch} ${ch.id}: no presentation metadata configured`);
    if (slug) {
      if (presentationBySlug[slug]) warnings.push(`${slug}: duplicate guide slug across batches`);
      presentationBySlug[slug] = meta;
    }
  }
}

const cssShared = fs.readFileSync(path.join(ROOT, "content/pages/faq.css"), "utf8");
const jsShared = fs.readFileSync(path.join(ROOT, "content/pages/faq.js"), "utf8");

const metaRows = [];
const indexCards = [];
const guideSlugs = [];

for (const doc of documents) {
for (const ch of doc.chunks) {
  const id = ch.id;
  const meta = articleMeta(doc.batch, id);
  if (!meta) throw new Error(`No presentation metadata configured for batch ${doc.batch} ${id}`);
  const { slug, metaDesc } = doc.seo[id];
  let { titleTag } = doc.seo[id];
  const later = LATER_BATCHES[doc.batch];
  if (later && !titleTag.endsWith("| Androcare")) titleTag += " | Androcare";
  const date = later ? `2026-12-${later.dates[ch.n - 1]}` : PUBLISH_DATES[id];
  const dateStr = monthName(date);
  const reviewed = later ? later.reviewed : date;
  guideSlugs.push(slug);

  for (const re of BANNED) {
    if (re.test(ch.text)) warnings.push(`${slug}: banned phrase ${re}`);
  }

  // Body runs from the article marker to the About-the-Doctor tail matter.
  const startAt = ch.text.indexOf("<!-- article");
  let bodyMd = ch.text.slice(startAt);
  bodyMd = bodyMd.replace(/<!--\s*article\s+A\d+\s+start\s*-->\s*/m, "");
  const aboutAt = bodyMd.search(/^## About the Doctor\s*$/m);
  if (aboutAt !== -1) bodyMd = bodyMd.slice(0, aboutAt);
  if (/\[ \]/.test(bodyMd)) warnings.push(`${slug}: unchecked verification item leaked into body`);

  const cleaned = clean(bodyMd.trim(), ch.localSlugs);
  const { intro, secs } = splitSections(cleaned);

  // Intro: h1, optional emergency box, reviewer line (dropped; the review card covers it).
  const introLines = intro.split("\n");
  const h1m = intro.match(/^#\s+(.+)$/m);
  const h1 = h1m ? h1m[1].trim() : titleTag;
  const introBlocks = blocks(
    introLines
      .filter((l) => !/^#\s/.test(l) && !/^Medically reviewed by/.test(l.trim()))
      .join("\n")
  );

  const byTitle = Object.fromEntries(secs.map((s) => [s.title, s.md]));
  const quickMd = byTitle["Quick Answer"] ?? "";
  const faqMd = byTitle["Frequently Asked Questions"] ?? "";
  const relatedMd = byTitle["Related Reading"] ?? "";
  const takeMd = byTitle["Key Takeaways"] ?? "";

  const DROP = new Set([
    "Quick Answer",
    "Frequently Asked Questions",
    "Related Reading",
    "Key Takeaways",
  ]);
  const bodySecs = secs.filter((s) => !DROP.has(s.title));

  const quickPara = (quickMd.split(/\n\s*\n/)[0] ?? "").trim();
  const keyPoints = takeMd.split("\n").filter((l) => /^-\s/.test(l)).map((l) => l.replace(/^-\s+/, "").trim());

  const faqs = [];
  for (const fp of faqMd.split(/^### /m).slice(1)) {
    const nl = fp.indexOf("\n");
    faqs.push({ q: fp.slice(0, nl).trim(), a: fp.slice(nl + 1).trim() });
  }

  const related = [];
  for (const line of relatedMd.split("\n")) {
    const lm = line.match(/\[([^\]]+)\]\(\/patient-guides\/([a-z0-9-]+)\/\)/);
    if (lm) related.push({ label: lm[1], slug: lm[2] });
  }

  // ---- body sections html ----
  const docSecs = [];
  const toc = [];
  let num = 0;
  const pushSec = (title, inner) => {
    num++;
    const sid = `s${num}`;
    toc.push(`<a href="#${sid}"><span>${String(num).padStart(2, "0")}</span>${esc(title)}</a>`);
    docSecs.push(`<section id="${sid}"><h2><span>${String(num).padStart(2, "0")}</span>${esc(title)}</h2>${inner}</section>`);
  };
  for (const s of bodySecs) pushSec(s.title, blocks(s.md));

  // ---- key point cards ----
  const cards = keyPoints
    .map((k, i) => {
      const kicon = (KEYPOINT_ICONS.find(([re]) => re.test(k)) || [null, "check"])[1];
      return `<article class="sx-card sp-up"><span class="sx-n">${String(i + 1).padStart(2, "0")}</span><span class="sx-i">${ic(kicon)}</span><p>${inline(k)}</p></article>`;
    })
    .join("");

  // ---- faq html ----
  const faqHtml = faqs
    .map((f, i) => `<details class="fh-q"${i === 0 ? " open" : ""}><summary>${inline(f.q)}</summary>${blocks(f.a)}</details>`)
    .join("");

  // ---- related cards ----
  const relatedCards = related
    .map((r, i) => {
      const ricon = presentationBySlug[r.slug]?.icon || "file";
      return `<a class="fh-rc sp-up${i % 4 === 1 ? " d1" : i % 4 === 2 ? " d2" : i % 4 === 3 ? " d3" : ""}" href="/${SECTION}/${r.slug}/">${ic(ricon)}<b>${esc(r.label)}</b><span>Patient guide</span><em>Read the guide ${ic("arrow")}</em></a>`;
    })
    .join("");
  const hub = CLUSTER_HUB[meta.cluster] ?? ["/", "Androcare", "building"];
  const hubCard = `<a class="fh-rc sp-up" href="${hub[0]}">${ic(hub[2])}<b>${hub[1]} at Androcare</b><span>Service guide</span><em>Read the guide ${ic("arrow")}</em></a>`;

  const html = `<main id="top" class="sp"><section class="sp-hero sx-hero"><div class="wrap sp-hero-in"><div class="sp-hero-copy"><nav class="fh-crumb sp-up" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/${SECTION}/">${SECTION_LABEL}</a><span>/</span><b>${esc(meta.crumb)}</b></nav><span class="sp-kick sp-up">${ic(meta.icon)}${esc(meta.cluster)} · patient guide</span><h1 class="sp-h1"><span class="sp-rv"><span>${inline(h1)}</span></span></h1><p class="sp-dek sp-up">${inline(quickPara)}<br><span class="sx-upd">${ic("clock")}Published ${dateStr} · Last medically reviewed ${monthName(reviewed)}</span></p><div class="sp-acts sp-up"><a class="btn btn-c" href="#detail">Read the full guide <span class="o">${ic("arrow")}</span></a></div></div><div class="sx-vis sp-up">${art(meta.icon, !!later)}</div></div></section>
<section class="pad sp-sec sp-mist" id="summary"><div class="wrap"><div class="sp-head sp-up"><span class="eb"><span class="b"></span>In 60 seconds</span><h2 class="sp-h2">Key points, <span class="sp-ac">at a glance.</span></h2></div><div class="sx-grid" style="--c:${Math.min(4, keyPoints.length)}">${cards}</div></div></section>
<section class="pad sp-sec" id="detail"><div class="wrap sx-legal"><nav class="sx-toc" aria-label="Contents"><b>Contents</b>${toc.join("")}<a href="#questions"><span>Q</span>Questions</a></nav><div class="sx-art2">${introBlocks}${docSecs.join("")}</div></div></section>
<section class="pad sp-sec sp-mist" id="questions"><div class="wrap"><div class="sp-head sp-up"><span class="eb"><span class="b"></span>Questions</span><h2 class="sp-h2">What patients <span class="sp-ac">usually ask.</span></h2></div><div class="fh-qs sp-up">${faqHtml}</div><p class="srcnote sp-up">This page is for general information and does not replace a consultation with a qualified doctor.</p><div class="sx-review sp-up"><span class="p5"><picture><source srcset="/images/doctors/dr-g-rahul-reddy-avatar.webp" type="image/webp"><img src="/images/doctors/dr-g-rahul-reddy-avatar.jpg" alt="Dr. G. Rahul Reddy" width="800" height="800" loading="lazy" decoding="async"></picture></span><p>${REVIEWER_LINE}</p></div><div class="sx-note sp-up">${ic("shield")}<p>These guides are general information, not advice for your own case. A diagnosis needs a consultation. Read the <a href="/terms/#disclaimer">medical disclaimer</a>.</p></div></div></section>
<section class="pad fh-rel" id="related"><div class="wrap"><div class="fh-head"><div><span class="eb sp-up"><span class="b"></span>Keep reading</span><h2 class="fh-h2">More <span class="fh-ac">guides.</span></h2></div><p class="lede sp-up d2">Related guides patients often read next, plus the service page for this topic.</p></div><div class="fh-rel-grid">${relatedCards}${hubCard}</div></div></section>
<section class="pad dark fh-cta" id="book"><div class="wrap"><span class="eb"><span class="b"></span>Ready when you are</span><h2 class="fh-h2">Consult Dr. G. Rahul Reddy <span class="fh-ac">in Jubilee Hills.</span></h2><p class="lede">If anything in this guide sounds familiar, a confidential consultation is the first step. Dr. G. Rahul Reddy sees patients himself, in English or Telugu, and explains each option in plain words. Book here: ${PHONE_DISPLAY}.</p><div class="fh-acts" style="justify-content:center"><a class="btn btn-c mag" href="${WA_BOOKING}" target="_blank" rel="noopener">Book on WhatsApp <span class="o">${ic("wa")}</span></a><a class="btn btn-g" href="tel:${PHONE_E164}">${ic("phone").replace('class="ic"', 'class="ic" style="font-size:19px"')}${PHONE_DISPLAY}</a></div><p class="fh-emerg">Medical emergency? Call 108 or 112, or go to the nearest emergency department.</p></div></section>
</main>`;

  // ---- jsonld (house graph shape) ----
  const pageUrl = `${BASE}/${SECTION}/${slug}/`;
  const faqEntities = faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a
        .replace(/\*\*([^*]+)\*\*/g, "$1")
        .replace(/\*([^*]+)\*/g, "$1")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/\s+/g, " ")
        .trim(),
    },
  }));
  const jsonld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${BASE}/#website`, url: `${BASE}/`, name: "Androcare", inLanguage: "en-IN", publisher: { "@id": `${BASE}/#organization` } },
      {
        "@type": "Organization", "@id": `${BASE}/#organization`, name: "Androcare", legalName: "Androcare Andrology and Men's Health Institute", url: `${BASE}/`,
        logo: { "@type": "ImageObject", url: `${BASE}/images/brand/androcare-logo.png`, width: 512, height: 512 },
        founder: { "@id": `${BASE}/#dr-g-rahul-reddy` }, foundingDate: "2014", telephone: PHONE_E164,
        address: { "@type": "PostalAddress", streetAddress: STREET_ADDRESS, addressLocality: "Hyderabad", addressRegion: "Telangana", postalCode: "500033", addressCountry: "IN" },
      },
      {
        "@type": "MedicalWebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: h1, description: metaDesc, inLanguage: "en-IN",
        isPartOf: { "@id": `${BASE}/#website` }, publisher: { "@id": `${BASE}/#organization` },
        datePublished: date, dateModified: reviewed, lastReviewed: reviewed,
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        about: [{ "@id": `${pageUrl}#entity-1` }], mainEntity: { "@id": `${pageUrl}#entity-1` },
        audience: { "@type": "MedicalAudience", audienceType: "Patient" },
        specialty: "https://schema.org/Urologic",
        author: { "@id": `${BASE}/#organization` }, reviewedBy: { "@id": `${BASE}/#dr-g-rahul-reddy` },
      },
      {
        "@type": "BreadcrumbList", "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
          { "@type": "ListItem", position: 2, name: SECTION_LABEL, item: `${BASE}/${SECTION}/` },
          { "@type": "ListItem", position: 3, name: h1, item: pageUrl },
        ],
      },
      { "@type": "MedicalCondition", "@id": `${pageUrl}#entity-1`, name: meta.cluster },
      {
        "@type": ["MedicalClinic", "LocalBusiness"], "@id": `${BASE}/#clinic`, name: "Androcare Andrology and Men's Health Institute", alternateName: "Androcare",
        url: `${BASE}/`, image: `${BASE}/images/clinic/androcare-entrance.jpg`, logo: `${BASE}/images/brand/androcare-logo.png`, telephone: PHONE_E164,
        address: { "@type": "PostalAddress", streetAddress: STREET_ADDRESS, addressLocality: "Hyderabad", addressRegion: "Telangana", postalCode: "500033", addressCountry: "IN" },
        medicalSpecialty: "Urologic",
      },
      {
        "@type": ["Physician", "Person"], "@id": `${BASE}/#dr-g-rahul-reddy`, name: "Dr. G. Rahul Reddy", honorificPrefix: "Dr.", honorificSuffix: QUALIFICATIONS,
        jobTitle: "Consultant Microsurgical Andrologist", url: `${BASE}/dr-rahul-reddy/`, image: `${BASE}/images/doctors/dr-g-rahul-reddy-andrologist-hyderabad.jpg`,
        worksFor: { "@id": `${BASE}/#clinic` },
        address: { "@type": "PostalAddress", streetAddress: STREET_ADDRESS, addressLocality: "Hyderabad", addressRegion: "Telangana", postalCode: "500033", addressCountry: "IN" },
        telephone: PHONE_E164,
      },
      { "@type": "FAQPage", "@id": `${pageUrl}#faq`, isPartOf: { "@id": `${pageUrl}#webpage` }, mainEntity: faqEntities },
    ],
  };

  // ---- markdown mirror ----
  const mirrorMd = `---
title: ${titleTag}
url: ${pageUrl}
last_updated: ${reviewed}
medical_review: reviewed
medical_reviewer: Dr. G. Rahul Reddy
medical_review_date: ${reviewed}
---

Home / ${SECTION_LABEL} / ${meta.crumb}

${cleaned}
`;

  const dir = path.join(ROOT, "content", "pages", SECTION);
  const pubDir = path.join(ROOT, "public", SECTION);
  fs.mkdirSync(dir, { recursive: true });
  fs.mkdirSync(pubDir, { recursive: true });
  fs.writeFileSync(path.join(dir, `${slug}.html`), html, "utf8");
  fs.writeFileSync(path.join(dir, `${slug}.css`), cssShared, "utf8");
  fs.writeFileSync(path.join(dir, `${slug}.js`), jsShared, "utf8");
  fs.writeFileSync(path.join(dir, `${slug}.jsonld`), JSON.stringify(jsonld), "utf8");
  fs.writeFileSync(path.join(pubDir, `${slug}.md`), mirrorMd, "utf8");

  metaRows.push({ slug: `${SECTION}/${slug}`, url: pageUrl, title: titleTag, desc: metaDesc, faq: faqs.length });
  indexCards.push({ slug, n: ch.n, h1, icon: meta.icon, cluster: meta.cluster, date, dateStr, pillar: !!meta.pillar });
}
}

// ---------- section index page ----------
function renderSections(cardList) {
  const clusters = {};
  for (const c of cardList) (clusters[c.cluster] ??= []).push(c);
  const sections = Object.entries(clusters)
    .map(([cluster, cards]) => {
      const [eb, h2] = CLUSTER_HEADS[cluster] ?? [cluster, cluster + "."];
      const grid = cards
        .sort((a, b) => (a.pillar === b.pillar ? a.n - b.n : a.pillar ? -1 : 1))
        .map(
          (c, i) =>
            `<a class="fh-rc sp-up${i % 4 === 1 ? " d1" : i % 4 === 2 ? " d2" : i % 4 === 3 ? " d3" : ""}" href="/${SECTION}/${c.slug}/">${ic(c.icon)}<b>${esc(c.h1)}</b><span>${c.pillar ? "Pillar guide · " : ""}${c.dateStr}</span><em>Read the guide ${ic("arrow")}</em></a>`
        )
        .join("");
      const id = `c-${slugify(cluster)}`;
      return `<section class="pad sp-sec" id="${id}"><div class="wrap"><div class="sp-head sp-up"><span class="eb"><span class="b"></span>${esc(eb)}</span><h2 class="sp-h2">${esc(h2.replace(/\.$/, ""))}<span class="sp-ac">.</span></h2></div><div class="fh-rel-grid">${grid}</div></div></section>`;
    })
    .join("\n");
  return { clusters, sections };
}

// Extends the published index in place with the new batch.
function appendToIndex() {
  const htmlPath = path.join(ROOT, `content/pages/${SECTION}.html`);
  const ldPath = path.join(ROOT, `content/pages/${SECTION}.jsonld`);
  const mdPath = path.join(ROOT, "public", `${SECTION}.md`);
  let html = fs.readFileSync(htmlPath, "utf8");
  if (indexCards.some((c) => html.includes(`/${SECTION}/${c.slug}/`))) return;
  const { sections } = renderSections(indexCards);
  const published = new Set([...html.matchAll(new RegExp(`href="/${SECTION}/([a-z0-9-]+)/"`, "g"))].map((m) => m[1])).size;
  const total = published + indexCards.length;
  const { oldTopics, newTopics } = LATER;
  const retitle = (text) => text
    .replace(`${published} in-depth patient guides`, `${total} in-depth patient guides`)
    .replaceAll(oldTopics, newTopics);

  html = retitle(html)
    .replace(/Updated \d{1,2} [A-Z][a-z]+ \d{4}/, `Updated ${monthName(INDEX_DATE)}`)
    .replace('<section class="pad dark fh-cta" id="book">', () => `${sections}\n<section class="pad dark fh-cta" id="book">`);
  fs.writeFileSync(htmlPath, html, "utf8");

  const ld = JSON.parse(fs.readFileSync(ldPath, "utf8"));
  const page = ld["@graph"].find((n) => n["@type"] === "CollectionPage");
  page.description = page.description.replace(oldTopics, newTopics);
  page.dateModified = page.lastReviewed = INDEX_DATE;
  const items = page.mainEntity.itemListElement;
  for (const c of indexCards) {
    items.push({ "@type": "ListItem", position: items.length + 1, name: c.h1, url: `${BASE}/${SECTION}/${c.slug}/` });
  }
  fs.writeFileSync(ldPath, JSON.stringify(ld), "utf8");

  const md = retitle(fs.readFileSync(mdPath, "utf8"))
    .replace(/^(last_updated|medical_review_date): .*$/gm, `$1: ${INDEX_DATE}`)
    .trimEnd();
  fs.writeFileSync(mdPath, `${md}\n${indexCards.map((c) => `- [${c.h1}](/${SECTION}/${c.slug}/)`).join("\n")}\n`, "utf8");
}

if (APPEND) appendToIndex();
else {
  const { clusters, sections } = renderSections(indexCards);

  const indexHtml = `<main id="top" class="sp"><section class="sp-hero sx-hero"><div class="wrap sp-hero-in"><div class="sp-hero-copy"><nav class="fh-crumb sp-up" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><b>${SECTION_LABEL}</b></nav><span class="sp-kick sp-up">${ic("file")}Patient guides</span><h1 class="sp-h1"><span class="sp-rv"><span>Men's fertility and sexual health,</span></span><span class="sp-ac sp-rv"><span>explained step by step.</span></span></h1><p class="sp-dek sp-up">${articleCount} in-depth patient guides on male infertility, azoospermia, trying to conceive and erectile dysfunction, written in plain language and medically reviewed by Dr. G. Rahul Reddy. Published through December 2026.<br><span class="sx-upd">${ic("clock")}Updated ${monthName(INDEX_DATE)}</span></p><div class="sp-acts sp-up"><a class="btn btn-c" href="#c-${slugify(Object.keys(clusters)[0] ?? "")}">Browse the guides <span class="o">${ic("arrow")}</span></a></div></div><div class="sx-vis sp-up">${art("file")}</div></div></section>
${sections}
<section class="pad dark fh-cta" id="book"><div class="wrap"><span class="eb"><span class="b"></span>Ready when you are</span><h2 class="fh-h2">Prefer to talk it through? <span class="fh-ac">Book a visit.</span></h2><p class="lede">A consultation with Dr. G. Rahul Reddy is private and unhurried. Your name and a preferred day are enough to book on WhatsApp.</p><div class="fh-acts" style="justify-content:center"><a class="btn btn-c mag" href="${WA_BOOKING}" target="_blank" rel="noopener">Book on WhatsApp <span class="o">${ic("wa")}</span></a><a class="btn btn-g" href="tel:${PHONE_E164}">${ic("phone").replace('class="ic"', 'class="ic" style="font-size:19px"')}${PHONE_DISPLAY}</a></div><p class="fh-emerg">Medical emergency? Call 108 or 112, or go to the nearest emergency department.</p></div></section>
</main>`;

  const indexUrl = `${BASE}/${SECTION}/`;
  const indexJsonld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${BASE}/#website`, url: `${BASE}/`, name: "Androcare", inLanguage: "en-IN", publisher: { "@id": `${BASE}/#organization` } },
      {
        "@type": "Organization", "@id": `${BASE}/#organization`, name: "Androcare", legalName: "Androcare Andrology and Men's Health Institute", url: `${BASE}/`,
        logo: { "@type": "ImageObject", url: `${BASE}/images/brand/androcare-logo.png`, width: 512, height: 512 },
        founder: { "@id": `${BASE}/#dr-g-rahul-reddy` }, foundingDate: "2014", telephone: PHONE_E164,
        address: { "@type": "PostalAddress", streetAddress: STREET_ADDRESS, addressLocality: "Hyderabad", addressRegion: "Telangana", postalCode: "500033", addressCountry: "IN" },
      },
      {
        "@type": "CollectionPage", "@id": `${indexUrl}#webpage`, url: indexUrl,
        name: "Patient Guides by Dr. G. Rahul Reddy", description: "In-depth, plain-language patient guides on male infertility, azoospermia, trying to conceive and erectile dysfunction, reviewed by Dr. G. Rahul Reddy.",
        inLanguage: "en-IN", isPartOf: { "@id": `${BASE}/#website` }, publisher: { "@id": `${BASE}/#organization` },
        datePublished: "2026-12-01", dateModified: INDEX_DATE, lastReviewed: INDEX_DATE,
        about: [{ "@id": `${BASE}/#clinic` }], reviewedBy: { "@id": `${BASE}/#dr-g-rahul-reddy` },
        breadcrumb: { "@id": `${indexUrl}#breadcrumb` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: indexCards.map((c, i) => ({
            "@type": "ListItem", position: i + 1, name: c.h1, url: `${BASE}/${SECTION}/${c.slug}/`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList", "@id": `${indexUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
          { "@type": "ListItem", position: 2, name: SECTION_LABEL, item: indexUrl },
        ],
      },
      {
        "@type": ["MedicalClinic", "LocalBusiness"], "@id": `${BASE}/#clinic`, name: "Androcare Andrology and Men's Health Institute", alternateName: "Androcare",
        url: `${BASE}/`, image: `${BASE}/images/clinic/androcare-entrance.jpg`, logo: `${BASE}/images/brand/androcare-logo.png`, telephone: PHONE_E164,
        address: { "@type": "PostalAddress", streetAddress: STREET_ADDRESS, addressLocality: "Hyderabad", addressRegion: "Telangana", postalCode: "500033", addressCountry: "IN" },
        medicalSpecialty: "Urologic",
      },
      {
        "@type": ["Physician", "Person"], "@id": `${BASE}/#dr-g-rahul-reddy`, name: "Dr. G. Rahul Reddy", honorificPrefix: "Dr.", honorificSuffix: QUALIFICATIONS,
        jobTitle: "Consultant Microsurgical Andrologist", url: `${BASE}/dr-rahul-reddy/`, image: `${BASE}/images/doctors/dr-g-rahul-reddy-andrologist-hyderabad.jpg`,
        worksFor: { "@id": `${BASE}/#clinic` },
        address: { "@type": "PostalAddress", streetAddress: STREET_ADDRESS, addressLocality: "Hyderabad", addressRegion: "Telangana", postalCode: "500033", addressCountry: "IN" },
        telephone: PHONE_E164,
      },
    ],
  };

  fs.writeFileSync(path.join(ROOT, `content/pages/${SECTION}.html`), indexHtml, "utf8");
  fs.writeFileSync(path.join(ROOT, `content/pages/${SECTION}.css`), cssShared, "utf8");
  fs.writeFileSync(path.join(ROOT, `content/pages/${SECTION}.js`), jsShared, "utf8");
  fs.writeFileSync(path.join(ROOT, `content/pages/${SECTION}.jsonld`), JSON.stringify(indexJsonld), "utf8");

  const indexMd = `---
title: Patient Guides by Dr. G. Rahul Reddy | Androcare
url: ${indexUrl}
last_updated: ${INDEX_DATE}
medical_review: reviewed
medical_reviewer: Dr. G. Rahul Reddy
medical_review_date: ${INDEX_DATE}
---

Home / ${SECTION_LABEL}

# Men's fertility and sexual health, explained step by step.

${articleCount} in-depth patient guides on male infertility, azoospermia, trying to conceive and erectile dysfunction, written in plain language and medically reviewed by Dr. G. Rahul Reddy.

${indexCards.map((c) => `- [${c.h1}](/${SECTION}/${c.slug}/)`).join("\n")}
`;
  fs.writeFileSync(path.join(ROOT, "public", `${SECTION}.md`), indexMd, "utf8");

  metaRows.unshift({
    slug: SECTION, url: indexUrl,
    title: "Patient Guides by Dr. G. Rahul Reddy | Androcare",
    desc: "Plain-language patient guides on male infertility, azoospermia, conception and erectile dysfunction, reviewed by Dr. G. Rahul Reddy in Hyderabad.",
    faq: 0, type: "standard",
  });
}

// ---------- seo-meta.csv ----------
{
  const csvPath = path.join(ROOT, "docs", "seo-meta.csv");
  const lines = fs.readFileSync(csvPath, "utf8").split(/\r?\n/).filter((l) => l.trim());
  const rows = metaRows.map((r) => {
    const q = (s) => (s.includes(",") || s.includes('"') ? `"${s.replace(/"/g, '""')}"` : s);
    return [
      r.slug, r.url, q(r.title), r.title.length, q(r.desc), r.desc.length, r.faq, r.type ?? "guide",
    ].join(",");
  });
  const firstGuideAt = lines.findIndex((l, i) => i > 0 && /^patient-guides[,/]/.test(l));
  const added = new Set(metaRows.map((r) => r.slug));
  const withoutGuides = lines.filter((l, i) => i === 0 || (APPEND ? !added.has(l.split(",")[0]) : !/^patient-guides[,/]/.test(l)));
  let beforeCount = firstGuideAt === -1 ? withoutGuides.length : firstGuideAt;
  if (APPEND) beforeCount = withoutGuides.findLastIndex((l) => /^patient-guides[,/]/.test(l)) + 1 || withoutGuides.length;
  if (APPEND) {
    const at = withoutGuides.findIndex((l) => l.startsWith(`${SECTION},`));
    if (at !== -1) {
      const desc = LATER.indexDesc;
      withoutGuides[at] = withoutGuides[at].replace(/"Plain-language[^"]*",\d+/, `"${desc}",${desc.length}`);
    }
  }
  const merged = [...withoutGuides.slice(0, beforeCount), ...rows, ...withoutGuides.slice(beforeCount)];
  fs.writeFileSync(csvPath, merged.join("\n") + "\n", "utf8");
}

console.log(`wrote ${articleCount} guide pages ${APPEND ? "and extended the index" : "+ index"}`);
for (const w of warnings) console.log("WARN:", w);
