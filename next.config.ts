import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "aclttpqstzeihtarmota.supabase.co",
        pathname: "/storage/v1/object/public/avatars/**",
      },
       {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        pathname: "/**",
      },
       {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '5mb',
    },
  },
};

export default nextConfig;
