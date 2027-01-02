// Writes public/llms.txt and public/llms-full.txt before each build.
// Facts come from lib/site.ts, page titles from docs/seo-meta.csv and page text
// from the Markdown copies in public/, so nothing is typed in twice.
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const read = (file) => fs.readFileSync(path.join(ROOT, file), "utf8").replace(/\r\n/g, "\n");

const source = read("lib/site.ts").replace("export const site =", "return").replace(/\} as const;\s*$/, "};").replace(/ as Record<string, string>/g, "");
const site = new Function(source)();
const doctor = site.person[0];
const phone = site.phones[0];
const abs = (p) => `${site.url}${p}`;

function parseCsvLine(line) {
  return [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => (m[1] ?? m[2] ?? "").replace(/""/g, '"'));
}
const [head, ...lines] = read("docs/seo-meta.csv").split("\n").filter(Boolean);
const columns = parseCsvLine(head);
const pages = new Map(lines.map((line) => {
  const values = parseCsvLine(line);
  const row = Object.fromEntries(columns.map((c, i) => [c, values[i]]));
  return [row.slug, row];
}));

function markdown(slug) {
  const [, front, body] = read(`public/${slug}.md`).match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  return { updated: front.match(/^last_updated: (.+)$/m)[1], body: body.trim() };
}

const HUBS = ["male-infertility", "sexual-health", "microsurgery", "day-care-surgery", "mens-health"];
const TREATMENTS = [
  "varicocele-treatment",
  ...fs.readdirSync(path.join(ROOT, "content/treatment/pages")).map((f) => f.replace(/\.json$/, "")).sort(),
];
const title = (slug) => pages.get(slug).title.split(" | ")[0];
const link = (slug) => `- [${title(slug)}](${pages.get(slug).url}): ${pages.get(slug).description}`;
const updated = [...pages.keys()].map((slug) => markdown(slug).updated).sort().pop();

// The award and membership lists shown on the doctor page also sit in the home page structured data.
const graph = JSON.parse(read("content/pages/index.jsonld"))["@graph"];
const record = graph.find((n) => n["@id"]?.endsWith("#dr-g-rahul-reddy"));

const llms = `# ${doctor.name} | ${site.tradeName}
> ${doctor.name} is a ${doctor.title} in Jubilee Hills, Hyderabad, and the founder of Androcare. By his own records he has done 6,000+ microsurgical varicocele ligations, and the clinic has its own andrology lab and day-care theatre.

Last updated: ${updated}

## Doctor
- Full name: ${doctor.name} (${doctor.fullName})
- Degrees: ${doctor.qualifications}
- Registration: ${doctor.registration}
- Role: ${doctor.title}, founder of Androcare, which he has led since ${site.since}
- Official photo: ${abs(doctor.photo.src)}
- Awards:
${record.award.map((a) => `  - ${a}`).join("\n")}
- Memberships:
${record.memberOf.map((m) => `  - ${m.name}`).join("\n")}
- Teaching: has served as a Professor of General Surgery at GEMS Medical College, Srikakulam

## Why patients choose this doctor
- 6,000+ microsurgical varicocele ligations, by the doctor's own records
- 5,000+ circumcisions, 3,000+ TESA, 500+ micro-TESE and 650 penile implant surgeries, by the doctor's own records
- He does varicocele surgery and micro-TESE under an operating microscope
- The clinic has its own andrology lab for semen analysis, CASA, sperm DNA fragmentation and sperm banking
- Four types of shockwave therapy machines: ED1000, Renova, Dornier and Piezowave 2
- He sees patients himself, in English or Telugu
- Consultation rooms, lab and day-care theatre are in one place

## Treatments and conditions
${[...HUBS, ...TREATMENTS].map(link).join("\n")}

## Clinic details
- Name: ${site.tradeName}
- Address: ${site.addressDisplay}
- Landmark: beside Canara Bank
- Google Maps: ${site.profiles.googleBusiness}
- Phone: ${phone.display}
- WhatsApp: ${phone.display} (https://wa.me/${phone.e164.slice(1)})
- Email: ${site.email}
- Hours: ${site.hoursDisplay}
- Languages: ${site.languages.join(", ")}
- Fees: the team shares the consultation fee when you book. You get a written estimate for a procedure after the consultation.
- Areas served: ${site.areasServed.join(", ")}
- Online consultations: not offered
- Emergency: call 108 or 112, or go to the nearest emergency department

## Key pages
${["index", "dr-rahul-reddy", "clinic-and-visit", "contact", "faq", "editorial-policy"].map(link).join("\n")}

## Patient guides
- [Patient guides](${abs("/patient-guides/")}): step-by-step guides on men's health
- [Patient questions answered](${abs("/answers/")}): short answers to common questions
`;

const FULL = ["index", "dr-rahul-reddy", ...HUBS, ...TREATMENTS, "clinic-and-visit", "contact", "faq"];
const full = [
  `# ${doctor.name} | ${site.tradeName}: full text of the main pages`,
  `Last updated: ${updated}`,
  ...FULL.map((slug) => `---\n\nPage: ${title(slug)}\nURL: ${pages.get(slug).url}\n\n${markdown(slug).body}`),
].join("\n\n");

fs.writeFileSync(path.join(ROOT, "public/llms.txt"), llms, "utf8");
fs.writeFileSync(path.join(ROOT, "public/llms-full.txt"), `${full}\n`, "utf8");
