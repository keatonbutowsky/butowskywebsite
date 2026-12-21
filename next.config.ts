import type { NextConfig } from "next";

const vercelAppHost = "butowskywebsite.vercel.app";

const holidaysHost = "holidays.butowsky.com";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: vercelAppHost }],
        destination: "https://butowsky.com/:path*",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "host", value: holidaysHost }],
          destination: "/holidays",
        },
      ],
    };
  },
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: vercelAppHost }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
