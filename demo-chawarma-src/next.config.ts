import type { NextConfig } from "next";

// Démo publiée dans le sous-dossier /demo-chawarma du dépôt ISST (GitHub Pages).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/ISST/demo-chawarma";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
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
