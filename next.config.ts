import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The route badge of `next dev` covers the mobile action bar in review screenshots. Errors still show up.
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Next.js 16 only serves the listed qualities. 90 is used for the hero poster and product cut-outs.
    qualities: [75, 90],
  },
};

export default nextConfig;
