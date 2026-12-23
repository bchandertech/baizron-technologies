import type { NextConfig } from "next";
import { getPendingSiteValues } from "./src/config/site";

if (process.env.DEPLOY_ENV === "production") {
  const pendingValues = getPendingSiteValues();

  if (pendingValues.length > 0) {
    throw new Error(
      `Production build blocked; confirm required site values: ${pendingValues.join(", ")}`,
    );
  }
}

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
