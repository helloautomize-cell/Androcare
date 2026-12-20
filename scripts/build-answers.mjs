// scripts/build-answers.mjs
// Builds the /answers/ section from the approved answer-page source document.
// Usage: node scripts/build-answers.mjs <path-to-source-md>
// Emits content/pages/answers/*. html/css/js/jsonld, public/answers/*.md and
// appends rows to docs/seo-meta.csv. Routes, nav and sitemap are edited by hand.

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC = process.argv[2];
if (!SRC || !fs.existsSync(SRC)) {
  console.error("usage: node scripts/build-answers.mjs <source-md-path>");
  process.exit(1);
}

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

// Topic icons, one per page, from the existing sprite.
const ICONS = {
  "low-sperm-count-treatment": "flask",
  "azoospermia-can-i-become-a-father": "baby",
  "low-sperm-count-without-ivf": "baby",
  "poor-sperm-motility-natural-pregnancy": "act",
  "sperm-retrieval-procedure": "sperm-retrieval",
  "vasectomy-reversal-success": "route",
  "male-infertility-tests": "lab-analysis",
  "when-should-men-get-sperm-tested": "cal",
  "casa-vs-regular-semen-analysis": "semen-dna",
  "sperm-banking-who-needs-it": "cryo-bank",
  "andrologist-vs-urologist": "steth",
  "varicocele-surgery-or-not": "vein-ligation",
  "microsurgical-varicocele-surgery-fertility": "micro",
  "varicocele-symptoms": "drop",
  "varicocele-vs-hydrocele": "drop",
  "scrotal-heaviness-after-standing": "act",
  "is-erectile-dysfunction-curable": "heart",
  "erection-problems-at-30": "heart",
  "shockwave-therapy-erectile-dysfunction": "zap",
  "penile-implant-when-recommended": "implant-device",
  "penile-doppler-test": "doppler-scan",
  "premature-ejaculation-treatment": "timer-control",
  "low-testosterone-symptoms": "hormone-low",
  "andropause-symptoms": "clock",
  "delayed-puberty-in-boys": "growth-up",
  "gynaecomastia-or-chest-fat": "users",
  "gynaecomastia-without-surgery": "shield",
  "enlarged-prostate-surgery-or-medicine": "pelvic-shield",
  "night-urination-enlarged-prostate": "clock",
  "blood-in-urine-causes": "drop",
};

// Pillar URLs named in the source that do not exist on this site yet are mapped
// to the closest live page so nothing links to a 404.
const LINK_REWRITE = [
  [/\https:\/\/www\.androcare\.in/g, BASE],
  [/\/male-infertility-treatment\//g, "/male-infertility/"],
  [/\/advanced-semen-analysis\//g, "/semen-analysis/"],
  [/\/erectile-dysfunction-treatment\//g, "/erectile-dysfunction-penile-doppler/"],
  [/\/mens-hormonal-health\//g, "/low-testosterone/"],
  [/\/gynaecomastia-treatment\//g, "/mens-health/"],
  [/\/prostate-treatment\//g, "/prostatitis-clinic/"],
];

// The service page each cluster points to for the fourth related card.
const CLUSTER_HUB = {
  "Male Infertility": ["/male-infertility/", "Male infertility", "baby"],
  "Fertility Diagnostics and Specialist Choice": ["/semen-analysis/", "Semen analysis", "lab-analysis"],
  "Varicocele and Testicular Health": ["/varicocele-treatment/", "Varicocele treatment", "vein-ligation"],
  "Erectile Dysfunction and Sexual Health": ["/erectile-dysfunction-penile-doppler/", "Erectile dysfunction", "heart"],
  "Hormones, Puberty and Gynaecomastia": ["/low-testosterone/", "Low testosterone", "hormone-low"],
  "Prostate and Urology": ["/prostatitis-clinic/", "Prostatitis and pelvic pain", "pelvic-shield"],
};

const CLUSTER_HEADS = {
  "Male Infertility": ["Male fertility", "Sperm count, azoospermia and treatment."],
  "Fertility Diagnostics and Specialist Choice": ["Tests and specialists", "Semen tests, sperm banking and who to see."],
  "Varicocele and Testicular Health": ["Varicocele and the testes", "Veins, heaviness and surgery decisions."],
  "Erectile Dysfunction and Sexual Health": ["Sexual health", "Erections, ejaculation and implants."],
  "Hormones, Puberty and Gynaecomastia": ["Hormones and growth", "Testosterone, puberty and male breast enlargement."],
  "Prostate and Urology": ["Prostate and urinary", "Enlarged prostate, night urination and blood in urine."],
};

const KEYPOINT_ICONS = [
  [/sperm|semen|motility|morphology|count/i, "flask"],
  [/time|month|week|day|how long/i, "clock"],
  [/test|report|scan|doppler|blood/i, "lab-analysis"],
  [/doctor|andrologist|clinic|visit|see/i, "steth"],
  [/surgery|operation|repair|implant/i, "micro"],
  [/baby|father|pregnan|conceiv|iui|ivf|icsi/i, "baby"],
  [/heart|ed|erect/i, "heart"],
  [/pain|swell|lump|urgent|emergency/i, "shield"],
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

// ---------- placeholder + link cleanup on raw text ----------
function clean(text) {
  let out = text
    .replace(/\{\{QUALIFICATIONS\}\}/g, QUALIFICATIONS)
    .replace(/\{\{BOOKING_URL\}\}/g, WA_BOOKING)
    .replace(/\{\{PHONE\}\}/g, PHONE_E164)
    .replace(/\{\{STREET_ADDRESS\}\}/g, STREET_ADDRESS)
    .replace(/\u2014/g, ", ")
    .replace(/\u2013/g, "-");
  for (const [re, rep] of LINK_REWRITE) out = out.replace(re, rep);
  out = out.replace(/\(\/answers\/([a-z0-9-]+)\)/g, "(/answers/$1/)");
  out = out.replace(/\[(https:\/\/wa\.me\/[^\]]*)\]\(\1\)/g, PHONE_DISPLAY);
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

function bareUrl(s) {
  return s.replace(/(?<![\"'=])(https?:\/\/[^\s<)]+)/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`);
}

// ---------- block-level markdown -> html ----------
function blocks(md, ctx) {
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
      const items = qlines.filter((l) => /^-\s/.test(l)).map((l) => l.replace(/^-\s+/, ""));
      const title = qlines.find((l) => /Key Points/i.test(l));
      if (title && items.length) {
        ctx.keyPoints = items;
      } else {
        out.push(`<blockquote>${qlines.map((l) => `<p>${inline(l)}</p>`).join("")}</blockquote>`);
      }
      continue;
    }
    if (/^-\s/.test(line)) {
      const items = [];
      while (i < lines.length && /^-\s/.test(lines[i])) { items.push(lines[i].replace(/^-\s+/, "")); i++; }
      ctx.listItems = items;
      out.push(`<ul>${items.map((x) => `<li>${inline(x)}</li>`).join("")}</ul>`);
      continue;
    }
    if (/^\d+\.\s/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) { items.push(lines[i].replace(/^\d+\.\s+/, "")); i++; }
      ctx.listItems = items;
      out.push(`<ol>${items.map((x) => `<li>${inline(x)}</li>`).join("")}</ol>`);
      continue;
    }
    // paragraph
    const paras = [line];
    i++;
    while (i < lines.length && lines[i].trim() && !/^(#{1,3}\s|\||>\s?|-\s|\d+\.\s)/.test(lines[i])) {
      paras.push(lines[i]); i++;
    }
    out.push(`<p>${inline(paras.join(" "))}</p>`);
  }
  return out.join("");
}

// ---------- frontmatter ----------
function parseFm(text) {
  const m = text.match(/---\n([\s\S]*?)\n---\n/);
  const fm = {};
  for (const line of m[1].split("\n")) {
    const mm = line.match(/^([a-zA-Z]+):\s*(.*)$/);
    if (!mm) continue;
    let v = mm[2].trim();
    if (v.startsWith('"') && v.endsWith('"')) v = v.slice(1, -1);
    else if (v.startsWith("[")) {
      try { v = JSON.parse(v.replace(/'/g, '"')); } catch { v = []; }
    }
    fm[mm[1]] = v;
  }
  return fm;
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

function art(icon) {
  return `<svg class="sx-art" viewBox="0 0 400 400" aria-hidden="true"><g class="sx-orb"><circle cx="200" cy="200" r="172" fill="none" stroke="#B9D7E1" stroke-width="1.2" stroke-dasharray="3 8"/><circle cx="372" cy="200" r="7" fill="#E3A13A"/><circle cx="28" cy="200" r="5" fill="#2B87A8"/><circle cx="200" cy="28" r="4" fill="#1C6E8A"/></g><circle cx="200" cy="200" r="128" fill="#E3F1F5"/><circle cx="200" cy="200" r="92" fill="#fff" stroke="#E3EAED" stroke-width="2"/><g class="sx-bob"><svg x="140" y="140" width="120" height="120" viewBox="0 0 24 24" style="color:#1C6E8A"><use href="#i-${icon}"/></svg></g></svg>`;
}

const ic = (n) => `<svg class="ic"><use href="#i-${n}"/></svg>`;

const warnings = [];

// ---------- parse all pages ----------
const raw = fs.readFileSync(SRC, "utf8").replace(/\r\n/g, "\n");
const marker = /<!--\s*=+\s*PAGE\s+(\d+)\s+of\s+30\s*\|\s*slug:\s*([a-z0-9-]+)\s*=+ -->/g;
const pages = [];
let m;
const marks = [];
while ((m = marker.exec(raw))) marks.push({ n: +m[1], slug: m[2], at: m.index });
for (let i = 0; i < marks.length; i++) {
  const end = i + 1 < marks.length ? marks[i + 1].at : raw.length;
  pages.push({ n: marks[i].n, slug: marks[i].slug, text: raw.slice(marks[i].at, end) });
}
if (pages.length !== 30) warnings.push(`expected 30 pages, found ${pages.length}`);

const cssShared = fs.readFileSync(path.join(ROOT, "content/pages/faq.css"), "utf8");
const jsShared = fs.readFileSync(path.join(ROOT, "content/pages/faq.js"), "utf8");

const metaRows = [];
const indexCards = [];

for (const pg of pages) {
  const { slug, n } = pg;
  const date = `2026-11-${String(n).padStart(2, "0")}`;
  const dateStr = monthName(date);
  const icon = ICONS[slug] ?? "chat";
  const fm = parseFm(pg.text);

  for (const re of BANNED) {
    if (re.test(pg.text)) warnings.push(`${slug}: banned phrase ${re}`);
  }

  const fmBlock = pg.text.match(/---\n[\s\S]*?\n---\n/)[0];
  const afterFm = pg.text.slice(pg.text.indexOf(fmBlock) + fmBlock.length);
  const schemaSplit = afterFm.split(/^## Schema\s*$/m);
  const bodyMd = schemaSplit[0].trim();
  const schemaJson = (schemaSplit[1] ?? "").match(/```json\n([\s\S]*?)```/);
  let srcSchema = null;
  try { srcSchema = JSON.parse(schemaJson ? schemaJson[1] : "null"); } catch (e) { warnings.push(`${slug}: schema parse failed`); }

  const cleaned = clean(bodyMd);
  const { intro, secs } = splitSections(cleaned);
  const h1m = intro.match(/^#\s+(.+)$/m);
  const h1 = h1m ? h1m[1].trim() : fm.title;

  const byTitle = Object.fromEntries(secs.map((s) => [s.title, s.md]));
  const quickMd = byTitle["Quick Answer"] ?? "";
  const faqMd = byTitle["Frequently Asked Questions"] ?? "";
  const consultMd = byTitle["Consult Dr. G. Rahul Reddy in Jubilee Hills"] ?? "";
  const relatedMd = byTitle["Related Reading"] ?? "";
  const refsMd = byTitle["References"] ?? "";
  const caseMd = byTitle["From the Clinic: A Case Example"] ?? "";
  const whenMd = byTitle["When should you see a doctor?"] ?? "";
  const noteMd = byTitle["Doctor's Note"] ?? "";

  const bodySecs = secs.filter(
    (s) =>
      ![
        "Quick Answer",
        "Frequently Asked Questions",
        "Consult Dr. G. Rahul Reddy in Jubilee Hills",
        "Related Reading",
        "References",
        "From the Clinic: A Case Example",
        "When should you see a doctor?",
        "Doctor's Note",
      ].includes(s.title)
  );

  // quick answer: first paragraph; key points: blockquote list
  const qaCtx = {};
  blocks(quickMd, qaCtx);
  const quickPara = (quickMd.split(/\n\s*\n/)[0] ?? "").trim();
  const keyPoints = qaCtx.keyPoints ?? [];

  // faq pairs
  const faqs = [];
  const faqParts = faqMd.split(/^### /m).slice(1);
  for (const fp of faqParts) {
    const nl = fp.indexOf("\n");
    faqs.push({ q: fp.slice(0, nl).trim(), a: fp.slice(nl + 1).trim() });
  }

  // references (numbered list)
  const refs = [];
  for (const line of refsMd.split("\n")) {
    const rm = line.match(/^\d+\.\s+(.*)$/);
    if (rm) refs.push(rm[1].trim());
  }

  // related links
  const related = [];
  for (const line of relatedMd.split("\n")) {
    const lm = line.match(/\[([^\]]+)\]\(\/answers\/([a-z0-9-]+)\)/);
    if (lm) related.push({ label: lm[1], slug: lm[2] });
  }

  // consult lede
  const consultText = consultMd
    .replace(/Book an appointment here:[^\n]*/g, "")
    .replace(/\[[^\]]*\]\(([^)]+)\)/g, "$1")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .join(" ");

  const words = cleaned.split(/\s+/).length;
  const readMin = Math.max(4, Math.round(words / 200));
  const category = fm.category || "Andrology";
  const crumb = (fm.primaryKeyword || h1).replace(/^(.)/, (c) => c.toUpperCase()).slice(0, 42);

  // ---- body sections html ----
  const docSecs = [];
  const toc = [];
  let num = 0;
  const pushSec = (title, inner) => {
    num++;
    const id = `s${num}`;
    toc.push(`<a href="#${id}"><span>${String(num).padStart(2, "0")}</span>${esc(title)}</a>`);
    docSecs.push(`<section id="${id}"><h2><span>${String(num).padStart(2, "0")}</span>${esc(title)}</h2>${inner}</section>`);
  };

  for (const s of bodySecs) {
    const c = {};
    pushSec(s.title, blocks(s.md, c));
  }
  // case example
  {
    const paras = caseMd
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter((p) => p && !/^Details changed/i.test(p));
    const quote = `<div class="sp-quote">${ic("users")}${paras.map((p) => `<p>${inline(p)}</p>`).join("")}<cite>Case example · details anonymised</cite></div>`;
    pushSec("From the clinic: a case example", quote);
  }
  // when to see a doctor
  {
    const c = {};
    pushSec("When should you see a doctor?", blocks(whenMd, c));
  }
  // doctor's note
  {
    const para = noteMd.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean).join(" ");
    const quote = `<div class="sp-quote">${ic("steth")}<p>${inline(para)}</p><cite>Dr. G. Rahul Reddy</cite></div>`;
    pushSec("Doctor's note", quote);
  }

  // ---- key point cards ----
  const cards = keyPoints
    .map((k, i) => {
      const kicon = (KEYPOINT_ICONS.find(([re]) => re.test(k)) || [null, "check"])[1];
      return `<article class="sx-card sp-up"><span class="sx-n">${String(i + 1).padStart(2, "0")}</span><span class="sx-i">${ic(kicon)}</span><p>${inline(k)}</p></article>`;
    })
    .join("");

  // ---- faq html ----
  const faqHtml = faqs
    .map(
      (f, i) =>
        `<details class="fh-q"${i === 0 ? " open" : ""}><summary>${inline(f.q)}</summary>${blocks(f.a, {})}</details>`
    )
    .join("");

  // ---- references html ----
  const refsHtml = refs
    .map((r, i) => `<li id="src-${i + 1}">${bareUrl(inline(r))}</li>`)
    .join("");

  // ---- related cards ----
  const relatedCards = related
    .map((r, i) => {
      const ricon = ICONS[r.slug] ?? "file";
      return `<a class="fh-rc sp-up${i % 4 === 1 ? " d1" : i % 4 === 2 ? " d2" : i % 4 === 3 ? " d3" : ""}" href="/answers/${r.slug}/">${ic(ricon)}<b>${esc(r.label)}</b><span>${esc(fm.cluster || category)}</span><em>Read the answer ${ic("arrow")}</em></a>`;
    })
    .join("");
  const hub = CLUSTER_HUB[fm.cluster] ?? ["/", "Androcare", "building"];
  const hubCard = `<a class="fh-rc sp-up" href="${hub[0]}">${ic(hub[2])}<b>${hub[1]} at Androcare</b><span>Service guide</span><em>Read the guide ${ic("arrow")}</em></a>`;

  const html = `<main id="top" class="sp"><section class="sp-hero sx-hero"><div class="wrap sp-hero-in"><div class="sp-hero-copy"><nav class="fh-crumb sp-up" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/answers/">Answers</a><span>/</span><b>${esc(crumb)}</b></nav><span class="sp-kick sp-up">${ic(icon)}${esc(category)} · patient answer</span><h1 class="sp-h1"><span class="sp-rv"><span>${inline(h1)}</span></span></h1><p class="sp-dek sp-up">${inline(quickPara)}<br><span class="sx-upd">${ic("clock")}Published ${dateStr} · Last medically reviewed ${dateStr}</span></p><div class="sp-acts sp-up"><a class="btn btn-c" href="#detail">Read the full answer <span class="o">${ic("arrow")}</span></a></div></div><div class="sx-vis sp-up">${art(icon)}</div></div></section>
<section class="pad sp-sec sp-mist" id="summary"><div class="wrap"><div class="sp-head sp-up"><span class="eb"><span class="b"></span>In 60 seconds</span><h2 class="sp-h2">Key points, <span class="sp-ac">at a glance.</span></h2></div><div class="sx-grid" style="--c:${Math.min(4, keyPoints.length)}">${cards}</div></div></section>
<section class="pad sp-sec" id="detail"><div class="wrap sx-legal"><nav class="sx-toc" aria-label="Contents"><b>Contents</b>${toc.join("")}<a href="#questions"><span>Q</span>Questions</a></nav><div class="sx-art2">${docSecs.join("")}</div></div></section>
<section class="pad sp-sec sp-mist" id="questions"><div class="wrap"><div class="sp-head sp-up"><span class="eb"><span class="b"></span>Questions</span><h2 class="sp-h2">What men <span class="sp-ac">usually ask.</span></h2></div><div class="fh-qs sp-up">${faqHtml}</div><div class="fh-refs sp-up"><p><b>Sources.</b></p><ol>${refsHtml}</ol><p class="srcnote">This page is for general information and does not replace a consultation with a qualified doctor.</p></div><div class="sx-review sp-up"><span class="p5"><picture><source srcset="/images/doctors/dr-g-rahul-reddy-avatar.webp" type="image/webp"><img src="/images/doctors/dr-g-rahul-reddy-avatar.jpg" alt="Dr. G. Rahul Reddy" width="800" height="800" loading="lazy" decoding="async"></picture></span><p>${REVIEWER_LINE}</p></div><div class="sx-note sp-up">${ic("shield")}<p>These answers are general information, not advice for your own case. A diagnosis needs a consultation. Read the <a href="/terms/#disclaimer">medical disclaimer</a>.</p></div></div></section>
<section class="pad fh-rel" id="related"><div class="wrap"><div class="fh-head"><div><span class="eb sp-up"><span class="b"></span>Keep reading</span><h2 class="fh-h2">More <span class="fh-ac">answers.</span></h2></div><p class="lede sp-up d2">Related questions patients often read next, plus the main guide for this topic.</p></div><div class="fh-rel-grid">${relatedCards}${hubCard}</div></div></section>
<section class="pad dark fh-cta" id="book"><div class="wrap"><span class="eb"><span class="b"></span>Ready when you are</span><h2 class="fh-h2">Consult Dr. G. Rahul Reddy <span class="fh-ac">in Jubilee Hills.</span></h2><p class="lede">${inline(consultText, { stripLinks: true })}</p><div class="fh-acts" style="justify-content:center"><a class="btn btn-c mag" href="${WA_BOOKING}" target="_blank" rel="noopener">Book on WhatsApp <span class="o">${ic("wa")}</span></a><a class="btn btn-g" href="tel:${PHONE_E164}">${ic("phone").replace('class="ic"', 'class="ic" style="font-size:19px"')}${PHONE_DISPLAY}</a></div><p class="fh-emerg">Medical emergency? Call 108 or 112, or go to the nearest emergency department.</p></div></section>
</main>`;

  // ---- jsonld (house graph shape) ----
  const pageUrl = `${BASE}/answers/${slug}/`;
  const desc = fm.description;
  const title = (fm.title || h1).replace(/\|\s*Hyderabad\s*$/, "| Androcare");
  const aboutName = srcSchema?.["@graph"]?.find((g) => g["@type"] === "MedicalWebPage")?.about?.name ?? category;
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
        "@type": "MedicalWebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: h1, description: desc, inLanguage: "en-IN",
        isPartOf: { "@id": `${BASE}/#website` }, publisher: { "@id": `${BASE}/#organization` },
        datePublished: date, dateModified: date, lastReviewed: date,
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
          { "@type": "ListItem", position: 2, name: "Answers", item: `${BASE}/answers/` },
          { "@type": "ListItem", position: 3, name: h1, item: pageUrl },
        ],
      },
      { "@type": "MedicalCondition", "@id": `${pageUrl}#entity-1`, name: aboutName },
      {
        "@type": ["MedicalClinic", "LocalBusiness"], "@id": `${BASE}/#clinic`, name: "Androcare Andrology and Men's Health Institute", alternateName: "Androcare",
        url: `${BASE}/`, image: `${BASE}/images/clinic/androcare-entrance.jpg`, logo: `${BASE}/images/brand/androcare-logo.png`, telephone: PHONE_E164,
        address: { "@type": "PostalAddress", streetAddress: STREET_ADDRESS, addressLocality: "Hyderabad", addressRegion: "Telangana", postalCode: "500033", addressCountry: "IN" },
        medicalSpecialty: "Urologic",
      },
      {
        "@type": ["Physician", "Person"], "@id": `${BASE}/#dr-g-rahul-reddy`, name: "Dr. G. Rahul Reddy", honorificPrefix: "Dr.", honorificSuffix: QUALIFICATIONS,
        jobTitle: "Consultant Microsurgical Andrologist", url: `${BASE}/dr-rahul-reddy/`, image: `${BASE}/images/doctors/dr-g-rahul-reddy-portrait.jpg`,
        medicalSpecialty: "Urologic", worksFor: { "@id": `${BASE}/#clinic` },
        address: { "@type": "PostalAddress", streetAddress: STREET_ADDRESS, addressLocality: "Hyderabad", addressRegion: "Telangana", postalCode: "500033", addressCountry: "IN" },
        telephone: PHONE_E164,
      },
      { "@type": "FAQPage", "@id": `${pageUrl}#faq`, isPartOf: { "@id": `${pageUrl}#webpage` }, mainEntity: faqEntities },
    ],
  };

  // ---- markdown mirror ----
  const mirrorMd = `---
title: ${title}
url: ${pageUrl}
last_updated: ${date}
medical_review: reviewed
medical_reviewer: Dr. G. Rahul Reddy
medical_review_date: ${date}
---

Home / Answers / ${crumb}

${cleaned}
`;

  // write files
  const dir = path.join(ROOT, "content", "pages", "answers");
  const pubDir = path.join(ROOT, "public", "answers");
  fs.mkdirSync(dir, { recursive: true });
  fs.mkdirSync(pubDir, { recursive: true });
  fs.writeFileSync(path.join(dir, `${slug}.html`), html, "utf8");
  fs.writeFileSync(path.join(dir, `${slug}.css`), cssShared, "utf8");
  fs.writeFileSync(path.join(dir, `${slug}.js`), jsShared, "utf8");
  fs.writeFileSync(path.join(dir, `${slug}.jsonld`), JSON.stringify(jsonld), "utf8");
  fs.writeFileSync(path.join(pubDir, `${slug}.md`), mirrorMd, "utf8");

  metaRows.push({ slug: `answers/${slug}`, url: pageUrl, title, desc, faq: faqs.length });
  indexCards.push({ slug, n, h1, icon, category, cluster: fm.cluster, date, dateStr });
}

// ---------- answers index page ----------
{
  const clusters = {};
  for (const c of indexCards) (clusters[c.cluster] ??= []).push(c);
  const sections = Object.entries(clusters)
    .map(([cluster, cards]) => {
      const [eb, h2] = CLUSTER_HEADS[cluster] ?? [cluster, cluster + "."];
      const grid = cards
        .sort((a, b) => a.n - b.n)
        .map(
          (c, i) =>
            `<a class="fh-rc sp-up${i % 4 === 1 ? " d1" : i % 4 === 2 ? " d2" : i % 4 === 3 ? " d3" : ""}" href="/answers/${c.slug}/">${ic(c.icon)}<b>${esc(c.h1)}</b><span>${esc(c.category)} · ${c.dateStr}</span><em>Read the answer ${ic("arrow")}</em></a>`
        )
        .join("");
      const id = `c-${slugify(cluster)}`;
      return `<section class="pad sp-sec" id="${id}"><div class="wrap"><div class="sp-head sp-up"><span class="eb"><span class="b"></span>${esc(eb)}</span><h2 class="sp-h2">${esc(h2.replace(/\.$/, ""))}<span class="sp-ac">.</span></h2></div><div class="fh-rel-grid">${grid}</div></div></section>`;
    })
    .join("\n");

  const indexHtml = `<main id="top" class="sp"><section class="sp-hero sx-hero"><div class="wrap sp-hero-in"><div class="sp-hero-copy"><nav class="fh-crumb sp-up" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><b>Answers</b></nav><span class="sp-kick sp-up">${ic("chat")}Patient answers</span><h1 class="sp-h1"><span class="sp-rv"><span>The questions men ask,</span></span><span class="sp-ac sp-rv"><span>answered plainly.</span></span></h1><p class="sp-dek sp-up">30 plain-language answers to the questions men most often ask about fertility, sexual health, hormones and prostate care. Every answer is written for patients and reviewed by Dr. G. Rahul Reddy.<br><span class="sx-upd">${ic("clock")}Updated 30 November 2026</span></p><div class="sp-acts sp-up"><a class="btn btn-c" href="#c-${slugify(Object.keys(clusters)[0] ?? "")}">Browse the answers <span class="o">${ic("arrow")}</span></a></div></div><div class="sx-vis sp-up">${art("chat")}</div></div></section>
${sections}
<section class="pad dark fh-cta" id="book"><div class="wrap"><span class="eb"><span class="b"></span>Ready when you are</span><h2 class="fh-h2">Still have a question? <span class="fh-ac">Ask us directly.</span></h2><p class="lede">The team answers questions about visits, tests and procedures on WhatsApp. Questions about your own health are best answered at a consultation.</p><div class="fh-acts" style="justify-content:center"><a class="btn btn-c mag" href="${WA_BOOKING}" target="_blank" rel="noopener">Book on WhatsApp <span class="o">${ic("wa")}</span></a><a class="btn btn-g" href="tel:${PHONE_E164}">${ic("phone").replace('class="ic"', 'class="ic" style="font-size:19px"')}${PHONE_DISPLAY}</a></div><p class="fh-emerg">Medical emergency? Call 108 or 112, or go to the nearest emergency department.</p></div></section>
</main>`;

  const indexUrl = `${BASE}/answers/`;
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
        name: "Patient Questions Answered by Dr. G. Rahul Reddy", description: "Plain-language answers to the 30 questions men most often ask about fertility, sexual health, hormones and prostate care, reviewed by Dr. G. Rahul Reddy.",
        inLanguage: "en-IN", isPartOf: { "@id": `${BASE}/#website` }, publisher: { "@id": `${BASE}/#organization` },
        datePublished: "2026-11-01", dateModified: "2026-11-30", lastReviewed: "2026-11-30",
        about: [{ "@id": `${BASE}/#clinic` }], reviewedBy: { "@id": `${BASE}/#dr-g-rahul-reddy` },
        breadcrumb: { "@id": `${indexUrl}#breadcrumb` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: indexCards.map((c, i) => ({
            "@type": "ListItem", position: i + 1, name: c.h1, url: `${BASE}/answers/${c.slug}/`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList", "@id": `${indexUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
          { "@type": "ListItem", position: 2, name: "Answers", item: indexUrl },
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
        jobTitle: "Consultant Microsurgical Andrologist", url: `${BASE}/dr-rahul-reddy/`, image: `${BASE}/images/doctors/dr-g-rahul-reddy-portrait.jpg`,
        medicalSpecialty: "Urologic", worksFor: { "@id": `${BASE}/#clinic` },
        address: { "@type": "PostalAddress", streetAddress: STREET_ADDRESS, addressLocality: "Hyderabad", addressRegion: "Telangana", postalCode: "500033", addressCountry: "IN" },
        telephone: PHONE_E164,
      },
    ],
  };

  fs.writeFileSync(path.join(ROOT, "content/pages/answers.html"), indexHtml, "utf8");
  fs.writeFileSync(path.join(ROOT, "content/pages/answers.css"), cssShared, "utf8");
  fs.writeFileSync(path.join(ROOT, "content/pages/answers.js"), jsShared, "utf8");
  fs.writeFileSync(path.join(ROOT, "content/pages/answers.jsonld"), JSON.stringify(indexJsonld), "utf8");

  const indexMd = `---
title: Patient Questions Answered by Dr. G. Rahul Reddy | Androcare
url: ${indexUrl}
last_updated: 2026-11-30
medical_review: reviewed
medical_reviewer: Dr. G. Rahul Reddy
medical_review_date: 2026-11-30
---

Home / Answers

# The questions men ask, answered plainly.

30 plain-language answers to the questions men most often ask about fertility, sexual health, hormones and prostate care, reviewed by Dr. G. Rahul Reddy.

${indexCards.map((c) => `- [${c.h1}](/answers/${c.slug}/)`).join("\n")}
`;
  fs.writeFileSync(path.join(ROOT, "public", "answers.md"), indexMd, "utf8");

  metaRows.unshift({
    slug: "answers", url: indexUrl,
    title: "Patient Questions Answered by Dr. G. Rahul Reddy | Androcare",
    desc: "Plain answers from Dr. G. Rahul Reddy to the questions men ask most about fertility, sexual health, hormones, puberty and prostate care in Hyderabad.",
    faq: 0, type: "standard",
  });
}

// ---------- seo-meta.csv ----------
{
  const csvPath = path.join(ROOT, "docs", "seo-meta.csv");
  const lines = fs.readFileSync(csvPath, "utf8").split(/\r?\n/).filter((l) => l.trim());
  const kept = lines.filter((l, i) => i === 0 || !/^answers[,/]/.test(l));
  const rows = metaRows.map((r) => {
    const q = (s) => (s.includes(",") || s.includes('"') ? `"${s.replace(/"/g, '""')}"` : s);
    return [
      r.slug, r.url, q(r.title), r.title.length, q(r.desc), r.desc.length, r.faq, r.type ?? "guide",
    ].join(",");
  });
  fs.writeFileSync(csvPath, [...kept, ...rows].join("\n") + "\n", "utf8");
}

console.log(`wrote ${pages.length} answer pages + index`);
for (const w of warnings) console.log("WARN:", w);
