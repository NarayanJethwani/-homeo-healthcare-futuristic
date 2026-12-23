import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  serverExternalPackages: ["firebase-admin"],
  experimental: {
    workerThreads: false,
    cpus: 1,
    webpackBuildWorker: true,
    webpackMemoryOptimizations: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  productionBrowserSourceMaps: false,
  // Ensure repertory JSON data files are bundled with serverless functions on Vercel
  outputFileTracingIncludes: {
    "/api/repertory": ["./public/data/**/*.json"],
  },
  // The governed repertory workspace contains source scans, generated shards,
  // manifests, and test artifacts. It is a build/editorial data store, not a
  // serverless function dependency. Production corpus reads must use the
  // configured artifact-store adapter before the governed repertory flags are
  // enabled. The legacy API's deployable JSON is included explicitly above.
  outputFileTracingExcludes: {
    "/*": ["./data/repertory/**/*"],
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "admin.homeo.healthcare",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "admin.homeo.healthcare",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.wp.com",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "*.wp.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/conditions",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/protocol",
        destination: "/evidence-based-homeopathy",
        permanent: true,
      },
      {
        source: "/doctor",
        destination: "/dr-narayan-jethwani",
        permanent: true,
      },
      {
        source: "/treatments",
        destination: "/store",
        permanent: true,
      },
      {
        source: "/blog",
        destination: "/blogs",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/contact-us",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/index.html",
        destination: "/admin/dashboard",
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      // Allow microphone access only on the public homepage and Lucy's own
      // same-origin document; the portal and all other routes keep the deny policy.
      ...["www.homeo.healthcare", "homeo.healthcare"].flatMap((host) =>
        ["/", "/lucy/:path*"].map((source) => ({
          source,
          has: [{ type: "host" as const, value: host.replace(/\./g, "\\.") }],
          headers: [{
            key: "Permissions-Policy",
            value: "camera=(), microphone=(self), geolocation=(), payment=(), usb=()",
          }],
        }))
      ),
    ];
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        net: false,
        http2: false,
        dns: false,
        tls: false,
        child_process: false,
        fs: false,
      };
    }
    return config;
  },
};

export default nextConfig;
