import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@health-companion/ui', '@health-companion/shared'],
  output: 'standalone',
  poweredByHeader: false,
};

export default nextConfig;
