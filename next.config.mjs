/* Static export for GitHub Pages. The site lives at
   https://<username>.github.io/one-eighty-concept/, so build with
   NEXT_PUBLIC_BASE_PATH=/one-eighty-concept (the deploy script sets it).
   Local dev needs no env var and runs at the root as before. */
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: base,
  assetPrefix: base,
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
