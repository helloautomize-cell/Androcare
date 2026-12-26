import type { NextConfig } from "next";
import redirects from "./docs/redirects.json";

const nextConfig: NextConfig = {
  agentRules: false,
  trailingSlash: true,
  async redirects() {
    return redirects as { source: string; destination: string; permanent: boolean }[];
  },
  async headers() {
    return [
      {
        source: "/:slug.md",
        headers: [
          { key: "content-type", value: "text/markdown; charset=utf-8" },
          { key: "X-Robots-Tag", value: "noindex" },
          { key: "cache-control", value: "public, max-age=3600" },
        ],
      },
      {
        source: "/answers/:slug.md",
        headers: [
          { key: "content-type", value: "text/markdown; charset=utf-8" },
          { key: "X-Robots-Tag", value: "noindex" },
          { key: "cache-control", value: "public, max-age=3600" },
        ],
      },
      {
        source: "/patient-guides/:slug.md",
        headers: [
          { key: "content-type", value: "text/markdown; charset=utf-8" },
          { key: "X-Robots-Tag", value: "noindex" },
          { key: "cache-control", value: "public, max-age=3600" },
        ],
      },
      {
        source: "/llms.txt",
        headers: [
          { key: "content-type", value: "text/plain; charset=utf-8" },
          { key: "cache-control", value: "public, max-age=3600" },
        ],
      },
      {
        source: "/llms-full.txt",
        headers: [
          { key: "content-type", value: "text/plain; charset=utf-8" },
          { key: "cache-control", value: "public, max-age=3600" },
        ],
      },
    ];
  },
};

export default nextConfig;
