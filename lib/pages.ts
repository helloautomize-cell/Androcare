import fs from "node:fs";
import path from "node:path";

const CONTENT_DIR = path.join(process.cwd(), "content", "pages");

export type ExtractedPage = {
  slug: string;
  html: string;
  css: string;
  js: string;
  jsonld: string;
};

export function getPageSlugs(): string[] {
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".html"))
    .map((f) => f.replace(/\.html$/, ""));
}

export function getPage(slug: string): ExtractedPage {
  const read = (ext: string) => fs.readFileSync(path.join(CONTENT_DIR, `${slug}.${ext}`), "utf8");
  return {
    slug,
    html: read("html"),
    css: read("css"),
    js: read("js"),
    jsonld: read("jsonld"),
  };
}

/** Reads one front matter value from the page's Markdown copy. */
export function markdownField(slug: string, field: string): string | undefined {
  const file = path.join(process.cwd(), "public", `${slug}.md`);
  if (!fs.existsSync(file)) return undefined;
  const head = fs.readFileSync(file, "utf8").slice(0, 800);
  return head.match(new RegExp(`^${field}:\\s*(.+?)\\s*$`, "m"))?.[1];
}

/** Slugs of every page in a section, read from the content folder so new pages are picked up by themselves. */
export function getSectionSlugs(section: "answers" | "patient-guides"): string[] {
  return fs
    .readdirSync(path.join(CONTENT_DIR, section))
    .filter((f) => f.endsWith(".html"))
    .map((f) => `${section}/${f.replace(/\.html$/, "")}`);
}

export type PageMeta = {
  slug: string;
  url: string;
  title: string;
  description: string;
  type: string;
};

function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = "";
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (inQ) {
      if (c === '"') {
        if (line[i + 1] === '"') { cur += '"'; i++; } else inQ = false;
      } else cur += c;
    } else if (c === '"') inQ = true;
    else if (c === ",") { out.push(cur); cur = ""; }
    else cur += c;
  }
  out.push(cur);
  return out;
}

let metaCache: Map<string, PageMeta> | null = null;

export function getAllPageMeta(): Map<string, PageMeta> {
  if (metaCache) return metaCache;
  const csv = fs.readFileSync(path.join(process.cwd(), "docs", "seo-meta.csv"), "utf8");
  const lines = csv.split(/\r?\n/).filter((l) => l.trim());
  const headers = parseCsvLine(lines[0]);
  const idx = (k: string) => headers.indexOf(k);
  const map = new Map<string, PageMeta>();
  for (const line of lines.slice(1)) {
    const cols = parseCsvLine(line);
    const m: PageMeta = {
      slug: cols[idx("slug")],
      url: cols[idx("url")],
      title: cols[idx("title")],
      description: cols[idx("description")],
      type: cols[idx("type")],
    };
    map.set(m.slug, m);
  }
  metaCache = map;
  return map;
}

export function getMeta(slug: string): PageMeta | undefined {
  return getAllPageMeta().get(slug);
}
