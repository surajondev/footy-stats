import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.footystats.org",
      },
    ],
  },
  /* config options here */
};

export default nextConfig;
