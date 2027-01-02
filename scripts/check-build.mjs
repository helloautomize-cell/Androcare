// Fails the build when a change would hide the site from search engines:
// robots.txt blocking everything, a page marked noindex, a wrong canonical,
// or an article that its index page does not link to.
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SITE = "https://www.androcare.in";
const errors = [];

const source = fs.readFileSync(path.join(ROOT, "lib/crawl-robots.ts"), "utf8").replace(/export const/g, "const");
const robots = new Function(`${source}; return robotsTxt;`)();
let agents = [];
let inRules = false;
const blocked = new Set();
for (const line of robots.split("\n")) {
  const [, key, value] = line.match(/^([\w-]+):\s*(.*)$/) ?? [];
  if (!key) continue;
  if (key.toLowerCase() === "user-agent") {
    if (inRules) agents = [];
    inRules = false;
    agents.push(value);
  } else {
    inRules = true;
    if (key.toLowerCase() === "disallow" && /^\/\*?$/.test(value.trim())) agents.forEach((a) => blocked.add(a));
  }
}
if (blocked.size) errors.push(`robots.txt blocks the whole site for: ${[...blocked].join(", ")}`);
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) errors.push("robots.txt has no sitemap line");

const CONTENT = path.join(ROOT, "content/pages");
const slugs = (dir) => fs.readdirSync(path.join(CONTENT, dir)).filter((f) => f.endsWith(".html")).map((f) => path.posix.join(dir, f.slice(0, -5)));
const all = [...slugs(""), ...slugs("answers"), ...slugs("patient-guides")];

// A local build keeps the finished pages in .next/server/app. On Vercel they are moved to another
// output folder, as /slug.html, /slug or /slug/index.html, so look in each place.
const OUTPUTS = [".next/server/app", ".vercel/output/static", ".next/output/static", "/vercel/output/static"].map((d) => path.resolve(ROOT, d));
const built = (slug) => {
  for (const dir of OUTPUTS) {
    for (const name of [`${slug}.html`, `${slug}/index.html`, slug]) {
      const file = path.join(dir, name);
      if (fs.existsSync(file) && fs.statSync(file).isFile()) return fs.readFileSync(file, "utf8");
    }
  }
  return null;
};

let read = 0;
for (const slug of all) {
  const html = built(slug);
  if (!html) continue;
  read += 1;
  if (/<meta name="(?:robots|googlebot)" content="[^"]*noindex/i.test(html)) errors.push(`${slug} is marked noindex`);
  const url = slug === "index" ? `${SITE}/` : `${SITE}/${slug}/`;
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]?.replace(/\/?$/, "/");
  if (canonical !== url) errors.push(`${slug} has canonical ${canonical}`);
}
if (read && read < all.length) errors.push(`${all.length - read} pages were not built`);

// The page settings in the code are checked as well, so the guard works wherever the output is kept.
const settings = fs.readdirSync(path.join(ROOT, "app"), { recursive: true })
  .map(String).filter((f) => /(^|[\\/])(page|layout)\.tsx$/.test(f)).map((f) => path.join("app", f));
for (const file of [...settings, "lib/pages.ts"]) {
  if (/index:\s*false|noindex/.test(fs.readFileSync(path.join(ROOT, file), "utf8"))) errors.push(`${file} marks pages noindex`);
}

for (const section of ["answers", "patient-guides"]) {
  const index = built(section);
  if (!index) continue;
  for (const slug of slugs(section)) if (!index.includes(`href="/${slug}/"`)) errors.push(`/${section}/ does not link to ${slug}`);
}

if (errors.length) {
  console.error(`[check-build] ${errors.length} problem(s):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(read ? `[check-build] ${read} pages open to search engines` : `[check-build] finished pages are kept elsewhere; robots.txt and ${settings.length} page settings files checked`);
