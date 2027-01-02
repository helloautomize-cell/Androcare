import { pageCssHash } from "@/lib/page-css";

export function PageStyles({ slug }: { slug: string }) {
  return <link rel="stylesheet" href={`/page-css/${pageCssHash(slug)}/`} precedence="page" />;
}
