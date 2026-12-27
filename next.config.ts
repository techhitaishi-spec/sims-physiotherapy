import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [["/programs", "/programs/bpt"], ["/mous", "/partnerships"], ["/outreach", "/clinical-training"], ["/alumni", "/placements"], ["/infrastructure/:room", "/infrastructure"]]
      .map(([source, destination]) => ({ source, destination, permanent: false }));
  },
  async headers() {
    return [
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] },
      { source: "/events/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};
export default config;
