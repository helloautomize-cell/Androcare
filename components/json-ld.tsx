import { buildSchemaGraph } from "@/lib/seo/schema";

export function JsonLd({ slug }: { slug: string }) {
  const json = JSON.stringify(buildSchemaGraph(slug)).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
