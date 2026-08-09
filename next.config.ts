import type { NextConfig } from 'next';

const config: NextConfig = {
  reactStrictMode: true,
  images: {
    // Property photography is the heaviest payload on a real-estate page; AVIF
    // first keeps the hero under control on mobile connections.
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 480, 640, 828, 1080, 1280, 1600, 1920],
  },
  experimental: { optimizePackageImports: ['lucide-react'] },
};

export default config;
