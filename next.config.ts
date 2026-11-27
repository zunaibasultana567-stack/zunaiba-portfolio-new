import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets the local test server work when opened by 127.0.0.1 or the home
  // network address, not only by localhost. Without this the page shows but
  // its buttons and the contact form do nothing.
  allowedDevOrigins: ["127.0.0.1", "192.168.*.*"],
  // Hides the round "N" badge and its "Rendering" / "Compiling" label that the
  // local test server shows in the bottom-left corner. Errors still appear.
  devIndicators: false,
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
};

export default nextConfig;
