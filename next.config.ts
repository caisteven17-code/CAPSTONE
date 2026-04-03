import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  env: {
    GEMINI_API_KEY: process.env.NEXT_PUBLIC_GEMINI_API_KEY || process.env.GEMINI_API_KEY || '',
    GOOGLE_MAPS_PLATFORM_KEY:
      process.env.NEXT_PUBLIC_GOOGLE_MAPS_PLATFORM_KEY ||
      process.env.GOOGLE_MAPS_PLATFORM_KEY ||
      '',
  },
};

export default nextConfig;
