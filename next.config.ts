import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  env: {
    VERCEL: process.env.VERCEL,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        port: '',
        pathname: '/*/**',
      },
    ],
  },
  serverExternalPackages: ['cache-manager'],
};

export default nextConfig;
