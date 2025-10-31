import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ['@uiw/react-heat-map'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'egdqkqcfgbfyiyxouiwk.supabase.co',
        pathname: '**',
      },
    ],
  },
  /* config options here */
};

export default nextConfig;
