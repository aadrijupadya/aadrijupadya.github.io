import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emit plain HTML to `out/` so the site can stay on GitHub Pages.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Stop `next dev` from generating an AGENTS.md in the repo.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
