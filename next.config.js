/** @type {import('next').NextConfig} */
const nextConfig = {
  // Changed from "standalone" to support dynamic routes
  // This allows pages to be rendered on-demand rather than at build time
  output: "standalone",
  images: {
    unoptimized: true,
  },
  typescript: {
    // ignoreBuildErrors: true,
  },
};

module.exports = nextConfig;