import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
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
      {
        source: "/menus",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/blog/categories/drinks",
        destination: "/drinks",
        permanent: true,
      },
      {
        source: "/blog/categories/events",
        destination: "/private-backroom-party",
        permanent: true,
      },
      {
        source: "/blog",
        destination: "/",
        permanent: true,
      },
      {
        source: "/blog/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/post/the-history-of-happy-hour",
        destination: "/specials",
        permanent: true,
      },
      {
        source: "/post/minnesota-brewery-spotlight-schells",
        destination: "/drinks",
        permanent: true,
      },
      {
        source: "/post/winter-beer-pairings",
        destination: "/drinks",
        permanent: true,
      },
      {
        source: "/post/minnesota-brewery-spotlight-surly",
        destination: "/drinks",
        permanent: true,
      },
      {
        source: "/post/the-art-of-bartending",
        destination: "/drinks",
        permanent: true,
      },
      {
        source: "/post/the-history-of-bloody-mary-s",
        destination: "/drinks",
        permanent: true,
      },
      {
        source: "/post/tonka-vodka-helping-to-fight-against-cancer",
        destination: "/drinks",
        permanent: true,
      },
      {
        source: "/post/diving-into-tradition-the-rich-history-of-the-friday-fish-fry",
        destination: "/specials",
        permanent: true,
      },
      {
        source: "/post/from-wings-to-pints-your-guide-to-wings-and-beer-pairings",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/post/the-history-of-appetizers",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/post/exploring-flatbreads-at-time-out-tavern-your-go-to-bar-in-minnesota",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/post/timeout-tavern-s-guide-to-epic-summer-food-and-beer-pairings",
        destination: "/menu",
        permanent: true,
      },
      {
        source: "/post/applefest-2023",
        destination: "/",
        permanent: true,
      },
      {
        source: "/post/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/shop",
        destination: "/",
        permanent: true,
      },
      {
        source: "/product-page/:path*",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
