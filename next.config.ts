import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/about-us",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/events",
        destination: "/private-backroom-party",
        permanent: true,
      },
      {
        source: "/corporate",
        destination: "/private-backroom-party",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
