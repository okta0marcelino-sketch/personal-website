import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `next build` writes the site to `out/` (deployable to Cloudflare Pages)
  output: "export",
  reactCompiler: true,
};

export default nextConfig;
