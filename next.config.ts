import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  experimental: {
    optimizePackageImports: [
      "react-icons/pi",
      "react-icons/gi",
      "react-icons/si",
      "react-icons/md",
      "react-icons/ri",
      "react-icons/fa6",
      "react-icons/fa",
      "react-icons/ci",
      "react-icons/im"
    ],
    inlineCss: true
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
