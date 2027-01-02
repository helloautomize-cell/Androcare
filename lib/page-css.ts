import { createHash } from "node:crypto";
import { getAllPageMeta, getPage } from "@/lib/pages";

/** Removes comments only; the rules stay exactly as written. */
const clean = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\n\s*\n/g, "\n").trim();

const files = new Map<string, string>();
const hashes = new Map<string, string>();

/** Pages with the same styles share one file, named after its content. */
export function pageCssHash(slug: string): string {
  const known = hashes.get(slug);
  if (known) return known;
  const css = clean(getPage(slug).css);
  const hash = createHash("sha256").update(css).digest("hex").slice(0, 12);
  files.set(hash, css);
  hashes.set(slug, hash);
  return hash;
}

export function allPageCss(): Map<string, string> {
  for (const slug of getAllPageMeta().keys()) pageCssHash(slug);
  return files;
}
