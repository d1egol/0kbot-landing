import withBundleAnalyzer from "@next/bundle-analyzer";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

const bundleAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      // Next.js hydration + GTM/GA/Meta Pixel require unsafe-inline/eval
      // va.vercel-scripts.com: Vercel Analytics/Speed Insights cargan first-party en prod
      // (/_vercel/insights/script.js) pero usan este CDN en dev/preview (script.debug.js)
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://connect.facebook.net https://calendly.com https://va.vercel-scripts.com",
      // Fonts are self-hosted via next/font — no external Google Fonts requests
      "style-src 'self' 'unsafe-inline'",
      "font-src 'self'",
      // Google Ads/GA4 remarketing pixels: ga-audiences se sirve desde el dominio Google regional del visitante (google.com/google.cl/…) y doubleclick
      "img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com https://www.facebook.com https://www.google.com https://www.google.cl https://googleads.g.doubleclick.net https://stats.g.doubleclick.net",
      // stats.g.doubleclick.net/g/collect: beacon de conversiones/audiencias GA4 con Google Signals activado
      "connect-src 'self' https://*.supabase.co https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://www.facebook.com https://calendly.com https://stats.g.doubleclick.net https://va.vercel-scripts.com",
      "frame-src https://calendly.com",
      "object-src 'none'",
      "base-uri 'self'",
    ].join("; "),
  },
];

const nextConfig = {
  reactStrictMode: true,
  // Next 16: fija workspace root al directorio del proyecto. Hay un package-lock.json en
  // C:\Users\dilop\ (raíz del usuario) por trabajo en otros repos que confunde la
  // detección automática de root y dispara el warning "multiple lockfiles detected".
  turbopack: {
    root: __dirname,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      // Sin información personal del fundador (Diego, 3-dic-2026)
      { source: "/nosotros", destination: "/#como-trabajamos", permanent: true },
      {
        source: "/blog/caso-real-distribuidora-ahorro-5-8-millones",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/blog/casos-exito-automatizacion",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/blog/ia-para-pymes-2025",
        destination: "/blog/ia-para-pymes-chile",
        permanent: true,
      },
    ];
  },
};

export default bundleAnalyzer(nextConfig);
