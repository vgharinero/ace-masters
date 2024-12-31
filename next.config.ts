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
  experimental: {
    serverActions: {
      allowedOrigins: ['https://urban-broccoli-4gw9rj66w7r27j96-3000.app.github.dev/', 'localhost:3000'],
    },
  },
};

export default nextConfig;
