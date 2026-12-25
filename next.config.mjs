/** @type {import('next').NextConfig} */

// Allow images from your CMS / CDN. Example: NEXT_PUBLIC_IMAGE_HOST=cdn.yourdomain.com
const imageHost = process.env.NEXT_PUBLIC_IMAGE_HOST;

const nextConfig = {
  reactStrictMode: true,
  // Optional: build into another folder (e.g. NEXT_DIST_DIR=.next-check) so a check build never clashes with a running dev server.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  compress: true,
  transpilePackages: ["three"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: imageHost
      ? [{ protocol: "https", hostname: imageHost }]
      : [],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(self)",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
