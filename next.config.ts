import type { NextConfig } from "next";

// Static site for GitHub Pages, which serves it under /<repository>. BASE_PATH is set by the deploy workflow.
const basePath = process.env.BASE_PATH ?? "";

const config: NextConfig = {
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { loader: "custom", loaderFile: "./lib/image-loader.ts", imageSizes: [320], deviceSizes: [640, 1080, 1920] },
};

export default config;
