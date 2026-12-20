import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
    },
    async rewrites() {
        return [
            {
                source: "/api/:path*",
                destination: "https://westmobile-api-800853918742.us-central1.run.app/:path*",
            },
        ];
    },
};

export default nextConfig;
