const CRAWLERS = [
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "DuckAssistBot",
  "Meta-ExternalAgent",
  "Amazonbot",
  "MistralAI-User",
  "CCBot",
];

// A named group replaces the * group, so both carry the same rules.
const RULES = ["Allow: /", "Disallow: /api/", "Disallow: /*?_rsc="];

export const robotsTxt = [
  "User-agent: *",
  ...RULES,
  "",
  ...CRAWLERS.map((bot) => `User-agent: ${bot}`),
  ...RULES,
  "",
  "Sitemap: https://www.androcare.in/sitemap.xml",
  "",
].join("\n");

// Other hosts answer with an X-Robots-Tag: noindex header, which crawlers can only see if they may fetch the page.
export const robotsPreviewTxt = "User-agent: *\nAllow: /\n";
