import type { NextConfig } from "next";
import { PUBLIC_SITE_URL } from "./src/lib/site-url";

const nextConfig: NextConfig = {
  // Let Next.js and Netlify's native adapter handle caching headers automatically
  async redirects() {
    return ['trenova.my.id', 'trenova-intelligence.vercel.app'].map((host) => ({
      source: '/:path*',
      has: [{ type: 'host', value: host.replaceAll('.', '\\.') }],
      destination: `${PUBLIC_SITE_URL}/:path*`,
      permanent: true,
    }));
  },
};

export default nextConfig;
