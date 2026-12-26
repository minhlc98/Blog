import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      new URL("https://pub-73aea855d3bb401981acc3d229226ef5.r2.dev/**"),
    ],
    // Strapi thêm hash vào tên file nên ảnh mới luôn có URL mới
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
