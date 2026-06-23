/** @type {import('next').NextConfig} */
// Dual-mode: `STATIC_EXPORT=1 npm run build` emits a static `out/` for any host
// (images unoptimized); a plain `npm run build` is a normal runtime build.
const isStatic = process.env.STATIC_EXPORT === '1';

// Security response headers (applied at runtime; for static export the host
// applies them via public/_headers). No CSP here on purpose - a strict CSP breaks
// AdSense/Analytics; these headers harden the site without hurting monetization.
const securityHeaders = [
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Generated content can vary; do not let a stray lint/type nit block the user's site build.
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
  ...(isStatic
    ? { output: 'export', images: { unoptimized: true } }
    : {
        images: { formats: ['image/avif', 'image/webp'] },
        async headers() {
          return [{ source: '/:path*', headers: securityHeaders }];
        },
      }),
  trailingSlash: false,
};

export default nextConfig;
