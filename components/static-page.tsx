import { getPage } from "@/lib/pages";
import { PageScript } from "@/components/page-script";
import { JsonLd } from "@/components/json-ld";

/**
 * Renders a static content page with its extracted styles, markup and behaviour.
 */
export function StaticPage({ slug, inlineCss = true }: { slug: string; inlineCss?: boolean }) {
  const page = getPage(slug);
  return (
    <>
      {/* eslint-disable-next-line react/no-danger */}
      {inlineCss ? <style dangerouslySetInnerHTML={{ __html: page.css }} /> : null}
      {/* eslint-disable-next-line react/no-danger */}
      <div dangerouslySetInnerHTML={{ __html: page.html }} suppressHydrationWarning />
      <JsonLd slug={slug} />
      <PageScript slug={slug} />
    </>
  );
}
