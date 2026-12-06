import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/eliminator", "/api/objections", "/api/score", "/api/progress", "/api/gate", "/api/checkout"],
    },
  };
}
