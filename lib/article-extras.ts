import { markdownField } from "@/lib/pages";
import { treatmentGuides } from "@/lib/navigation";

/** Articles that do not already link to a treatment page in their own text. */
const RELATED_TREATMENT: Record<string, string> = {
  "answers/low-sperm-count-without-ivf": "semen-analysis",
  "answers/low-sperm-count-treatment": "varicocele-treatment",
  "answers/poor-sperm-motility-natural-pregnancy": "semen-analysis",
  "answers/sperm-retrieval-procedure": "azoospermia-sperm-retrieval",
  "answers/azoospermia-can-i-become-a-father": "azoospermia-sperm-retrieval",
  "patient-guides/sperm-dna-fragmentation-test": "semen-analysis",
  "patient-guides/fever-dengue-sperm-count": "semen-analysis",
  "patient-guides/smoking-alcohol-vaping-sperm-quality": "semen-analysis",
  "patient-guides/heat-and-sperm-count": "semen-analysis",
  "patient-guides/obesity-diabetes-sperm-quality": "semen-analysis",
  "patient-guides/male-infertility-causes-tests-treatment": "couple-fertility-evaluation",
  "patient-guides/curved-erection-normal-or-peyronies": "shockwave-therapy",
};

function longDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** Adds the review date to the byline and, where needed, one link to the matching treatment page. */
export function withArticleExtras(slug: string, html: string): string {
  if (!/^(answers|patient-guides)\/./.test(slug)) return html;
  const reviewed = markdownField(slug, "medical_review_date");
  const treatment = treatmentGuides.find((g) => g.href === `/${RELATED_TREATMENT[slug]}/`);
  const line = treatment ? `<p class="srcnote">Related treatment: <a href="${treatment.href}">${treatment.title}</a></p>` : "";
  return html.replace(
    /(<div class="sx-review[^]*?TSMC Reg\. No\. 58330\.)(<\/p><\/div>)/,
    (_, byline: string, end: string) => `${byline}${reviewed ? ` Reviewed on ${longDate(reviewed)}.` : ""}${end}${line}`,
  );
}
