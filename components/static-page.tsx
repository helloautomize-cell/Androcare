import { getPage } from "@/lib/pages";
import { PageScript } from "@/components/page-script";
import { JsonLd } from "@/components/json-ld";

/**
 * Renders a static content page with its extracted styles, markup and behaviour.
 */
export function StaticPage({ slug }: { slug: string }) {
  const page = getPage(slug);
  return (
    <>
      {/* eslint-disable-next-line react/no-danger */}
      <style dangerouslySetInnerHTML={{ __html: page.css }} />
      {/* eslint-disable-next-line react/no-danger */}
      <div dangerouslySetInnerHTML={{ __html: page.html }} suppressHydrationWarning />
      <JsonLd slug={slug} />
      <PageScript js={page.js} slug={slug} />
    </>
  );
}
