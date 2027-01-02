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
const built = (slug) => fs.readFileSync(path.join(ROOT, ".next/server/app", `${slug}.html`), "utf8");
for (const slug of all) {
  const html = built(slug);
  if (/<meta name="(?:robots|googlebot)" content="[^"]*noindex/i.test(html)) errors.push(`${slug} is marked noindex`);
  const url = slug === "index" ? `${SITE}/` : `${SITE}/${slug}/`;
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]?.replace(/\/?$/, "/");
  if (canonical !== url) errors.push(`${slug} has canonical ${canonical}`);
}
for (const section of ["answers", "patient-guides"]) {
  const index = built(section);
  for (const slug of slugs(section)) if (!index.includes(`href="/${slug}/"`)) errors.push(`/${section}/ does not link to ${slug}`);
}

if (errors.length) {
  console.error(`[check-build] ${errors.length} problem(s):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`[check-build] ${all.length} pages open to search engines`);
