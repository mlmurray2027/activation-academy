import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/eliminator/*": ["./objection-eliminator/data/objections.json"],
    "/api/*": ["./objection-eliminator/data/objections.json"],
  },
  async redirects() {
    return [
      {
        source: "/lessons/the-inventory",
        destination: "/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
