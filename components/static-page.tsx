import { getPage } from "@/lib/pages";
import { PageScript } from "@/components/page-script";
import { PageStyles } from "@/components/page-styles";
import { JsonLd } from "@/components/json-ld";
import { withArticleExtras } from "@/lib/article-extras";

/**
 * Renders a static content page with its styles, markup and behaviour.
 */
export function StaticPage({ slug, inlineCss = true }: { slug: string; inlineCss?: boolean }) {
  return (
    <>
      {inlineCss ? <PageStyles slug={slug} /> : null}
      {/* eslint-disable-next-line react/no-danger */}
      <div dangerouslySetInnerHTML={{ __html: withArticleExtras(slug, getPage(slug).html) }} suppressHydrationWarning />
      <JsonLd slug={slug} />
      <PageScript slug={slug} />
    </>
  );
}
