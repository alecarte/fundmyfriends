import type { MetadataRoute } from "next";

// Round surfaces are private and must never be indexed (SPEC §5 guardrail).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", disallow: ["/r/", "/app/"] }],
  };
}
