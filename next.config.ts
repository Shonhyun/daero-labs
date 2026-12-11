import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  async rewrites() {
    return [
      // Client sample pages live in public/demo/<name>/index.html
      { source: "/demo/:slug", destination: "/demo/:slug/index.html" },
    ];
  },
};

export default nextConfig;
