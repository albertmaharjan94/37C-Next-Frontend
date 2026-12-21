import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   images: {
    dangerouslyAllowLocalIP: true,
    remotePatterns:[
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      }
    ]
  },
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
