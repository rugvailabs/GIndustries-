import type { NextConfig } from "next";
import createBundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = createBundleAnalyzer({ enabled: process.env.ANALYZE === "true" });

const nextConfig: NextConfig = {
  /* config options here */
  // Self-hosted on a bare EC2 instance (no platform build step) - standalone output
  // traces only the node_modules the server actually needs into .next/standalone.
  output: "standalone",
  // Output-file-tracing only follows JS require()s, so it can't see that sharp's
  // native addon dynamically links libvips DLLs/SOs at runtime — without this,
  // the standalone build ships the .node file but not its native dependencies,
  // sharp fails to load, and next/image silently serves every image unoptimized
  // at full original size (caught and swallowed by Next's own fallback-on-error).
  outputFileTracingIncludes: {
    "/*": ["node_modules/sharp/**/*", "node_modules/@img/**/*"],
  },
  experimental: {
    // Default is 1MB; admin product-image uploads (phone photos) routinely exceed that.
    // Cap at 5MB — resolveImage() in shop-products/actions.ts rejects files above this too.
    serverActions: { bodySizeLimit: "5mb" },
  },
  images: {
    qualities: [70, 75, 80],
    // Prefer AVIF (smaller) over WebP where the requesting browser supports it.
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        // Admin-uploaded media served from Cloudinary.
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        // Static marketing photos under /public/images — filenames are stable
        // content identifiers now, so a long immutable cache is safe.
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);
