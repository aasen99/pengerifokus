import type { NextConfig } from "next";
import { ordbokRedirects } from "./src/lib/ordbok-topics";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [
      ...ordbokRedirects,
      {
        source: "/kombinasjoner",
        destination: "/fordeler",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
