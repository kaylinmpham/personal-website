import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/mint-condition",
        destination:
          "https://chromewebstore.google.com/detail/einkjpadmpkeaifhbbhiidohjmfdllip?utm_source=item-share-cb",
        permanent: false,
      },
    ];
  },
  images: {
    remotePatterns: [
      // Spotify album art
      { protocol: "https", hostname: "i.scdn.co" },
      // Goodreads/Amazon book covers
      { protocol: "https", hostname: "i.gr-assets.com" },
      { protocol: "https", hostname: "*.gr-assets.com" },
      // Open Library covers
      { protocol: "https", hostname: "covers.openlibrary.org" },
      // Instagram posts via Behold
      { protocol: "https", hostname: "behold.pictures" },
      { protocol: "https", hostname: "*.behold.pictures" },
    ],
  },
};

export default nextConfig;
