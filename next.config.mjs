/** @type {import('next').NextConfig} */
const isStatic = process.env.STATIC_EXPORT === "1";
const basePath = isStatic ? "/guaiamu-travel-platform" : "";

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Vitrine estática para GitHub Pages; o build normal (Vercel/local) continua igual.
  ...(isStatic ? { output: "export", basePath, trailingSlash: true } : {}),
  images: isStatic
    ? { unoptimized: true }
    : {
        remotePatterns: [
          { protocol: "https", hostname: "lh3.googleusercontent.com" },
        ],
      },
  async headers() {
    if (isStatic) return [];
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self), payment=()" },
          // Somente framing: não substitui a CSP do Next nem restringe scripts/styles.
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
        ],
      },
      {
        source: "/llms.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/llms-full.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" },
        ],
      },
      { source: "/api/:path*", headers: noindex },
      { source: "/profile", headers: noindex },
      { source: "/messages", headers: noindex },
      { source: "/business/dashboard", headers: noindex },
      { source: "/business/claim", headers: noindex },
      { source: "/business/claim/success", headers: noindex },
      { source: "/search", headers: noindex },
      { source: "/feed", headers: noindex },
      { source: "/itinerary", headers: noindex },
    ];
  },
};

export default nextConfig;
