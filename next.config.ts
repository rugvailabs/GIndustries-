import type { NextConfig } from "next";
import createBundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = createBundleAnalyzer({ enabled: process.env.ANALYZE === "true" });

const nextConfig: NextConfig = {
  /* config options here */
  // Currently deployed on Vercel, which ignores this and uses its own build
  // pipeline — kept for a planned migration to a self-hosted platform (e.g.
  // Railway), where standalone output (tracing only the node_modules the
  // server actually needs into .next/standalone) becomes load-bearing again.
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
    // shortcut: 'unsafe-inline' on script-src/style-src, not nonce-based — this site
    // is statically generated (output: standalone, prerendered pages), and Next.js
    // nonces require dynamic rendering on every page. Upgrade to nonces (see
    // middleware-based CSP in Next's docs) only if the site moves to dynamic rendering.
    const isDev = process.env.NODE_ENV === "development";
    const csp = [
      "default-src 'self'",
      // 'unsafe-eval' only in dev — React's dev-mode debugging (stack reconstruction)
      // needs it; React never calls eval() in production.
      `script-src 'self' 'unsafe-inline' https://checkout.razorpay.com${isDev ? " 'unsafe-eval'" : ""}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https://res.cloudinary.com",
      "font-src 'self' data:",
      "connect-src 'self' https://api.razorpay.com https://lumberjack.razorpay.com",
      "frame-src https://api.razorpay.com https://checkout.razorpay.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      "upgrade-insecure-requests",
    ].join("; ");

    return [
      {
        // Static marketing photos under /public/images — filenames are stable
        // content identifiers now, so a long immutable cache is safe.
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);
