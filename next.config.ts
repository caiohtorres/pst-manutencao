import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    localPatterns: [
      {
        pathname: "/images/**",
      },
    ],
  },
  cacheComponents: true,
  partialPrefetching: true,
  devIndicators: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Endereço principal: https://pstmanutencao.com.br (sem www).
  // Redirecionamento permanente (308) evita duas cópias do site no Google.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.pstmanutencao.com.br" }],
        destination: "https://pstmanutencao.com.br/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
