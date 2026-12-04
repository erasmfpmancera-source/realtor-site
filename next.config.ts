import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  basePath: '/realtor-site',
  assetPrefix: '/realtor-site/', 
  trailingSlash: true,
};

export default nextConfig;