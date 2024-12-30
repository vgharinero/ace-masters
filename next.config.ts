import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  env: {
    VERCEL: process.env.VERCEL,
  },
  images: {
    unoptimized: true,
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
  experimental: {
    serverActions: {
      allowedOrigins: ['*.app.github.dev'],
    },
  },
};

export default nextConfig;
