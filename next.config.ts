import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export deploys cleanly to Cloudflare Pages (finako.me)
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
