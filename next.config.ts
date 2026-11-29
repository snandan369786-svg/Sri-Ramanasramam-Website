import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920],
  },
  poweredByHeader: false,
  // The detailed Timeline page was retired in favour of Life in Pictures
  async redirects() {
    return [{ source: "/bhagavan/timeline", destination: "/bhagavan/life-in-pictures", permanent: true }];
  },
};

export default nextConfig;
