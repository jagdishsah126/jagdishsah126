/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Runtime security headers below require a server (so this is not a static
  // `output: "export"` build). `next/image` optimisation is enabled as well,
  // giving images responsive srcset and AVIF/WebP instead of raw full-size files.
  trailingSlash: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          // No `preload` and no `includeSubDomains`: the subdomains are
          // separate projects, and committing them to HSTS from here would be
          // a promise this config cannot keep.
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
        ],
      },
    ];
  },
};

export default nextConfig;
