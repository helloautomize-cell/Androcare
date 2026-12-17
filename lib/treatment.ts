import fs from "node:fs";
import path from "node:path";

const TP_DIR = path.join(process.cwd(), "content", "treatment");

export type GaugeMetric = {
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  val: number;
  ref: string;
  zones: [number, string, string][];
};

export type TreatmentPage = {
  title: string;
  meta: string;
  hub: [string, string];
  crumb: string;
  h1: [string, string];
  dek: string;
  read: number;
  updated?: string;
  glance: [string, string, string][];
  wa: string;
  ask: string;
  quick?: { cards: [string, string, string][] };
  spot?: {
    toc: string; eb: string; h2: [string, string]; intro?: string;
    cards: { s: "w" | "t" | "s" | "d" | "f"; i: string; k: string; t: string; p: string; n?: string }[];
    marquee?: string[];
  };
  what?: {
    toc: string; eb: string; h2: [string, string];
    paras: string[]; note?: string; hs: [number, number, string][]; cap: string;
  };
  signs?: {
    toc: string; eb: string; h2: [string, string];
    intro: string; items: string[]; msg: string[]; alert?: [string, string];
  };
  check?: {
    toc: string; eb: string; h2: [string, string]; type: "gauge" | "track";
    intro: string[];
    metrics?: GaugeMetric[];
    cols?: string[];
    lanes?: { label: string; items: [number, string, string][] }[];
    hint?: string;
    after?: string[]; note?: string;
  };
  fit?: {
    toc: string; eb: string; h2: [string, string];
    intro: string; cols?: [string, string]; opts: [string, string, string][];
  };
  tests?: {
    toc: string; eb: string; h2: [string, string];
    intro?: string; cards: [string, string, string, string][];
  };
  procedure?: {
    toc: string; eb: string; h2: [string, string];
    intro: string; steps: [string, string][];
  };
  compare?: {
    toc: string; eb: string; h2: [string, string];
    intro: string; aria: string;
    sorts: [string, string][]; head: string[];
    rows: {
      name: [string, string]; best?: boolean;
      k: Record<string, string | number>;
      cells: (string | [number, string])[];
    }[];
    note: string;
  };
  results?: {
    toc: string; eb: string; h2: [string, string];
    charts: ({
      title: string; sub: string; src: string;
    } & ({ type: "bars"; rows: [string, number, string, boolean?][] } | { type: "dots"; n: number }))[];
    paras: string[];
    risklabels?: [string, string, string];
    risks: string[][];
  };
  recovery?: {
    toc: string; eb: string; h2: [string, string];
    intro: string; cal?: Record<string, string>; miles: [string, string][];
  };
  faq?: {
    toc: string;
    qs: [string, string][];
    src: [string, string, string][];
  };
  related: [string, string, string, string, boolean][];
  cta: { h2: [string, string]; lede: string; wa: string; emerg: string };
};

export type TreatmentArt = { what: string; proc: string; lens: string };

export function getTreatmentSlugs(): string[] {
  return fs
    .readdirSync(path.join(TP_DIR, "pages"))
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""));
}

export function isTreatmentPage(slug: string): boolean {
  return getTreatmentSlugs().includes(slug);
}

export function getTreatmentPage(slug: string): { page: TreatmentPage; art: TreatmentArt } {
  const page = JSON.parse(fs.readFileSync(path.join(TP_DIR, "pages", `${slug}.json`), "utf8")) as TreatmentPage;
  const art = JSON.parse(fs.readFileSync(path.join(TP_DIR, "art", `${slug}.json`), "utf8")) as TreatmentArt;
  return { page, art };
}

/** Builds the clinic WhatsApp link. */
export function waLink(text: string): string {
  return "https://wa.me/918332850090?text=" + text.replace(/ /g, "%20").replace(/,/g, "%2C").replace(/\?/g, "%3F");
}

/** Canonical section order; sections render only when present. */
export const SECTION_ORDER = [
  "quick", "spot", "what", "signs", "check", "fit", "tests",
  "procedure", "compare", "results", "recovery", "faq",
] as const;
