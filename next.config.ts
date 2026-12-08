import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    resolveAlias: {
      module: { browser: "./src/presentation/workspace/utils/empty-module.ts" },
    },
  },
  
};

export default nextConfig;
