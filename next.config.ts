import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  turbopack: { root: process.cwd() },
  // Keep dev-server generated instructions out of this small project.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default config;
