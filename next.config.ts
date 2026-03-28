import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'encrypted-tbn0.gstatic.com',
      },
      {
        protocol: 'https',
        hostname: 'randomuser.me',
      },
      {
        protocol: 'https',
        hostname: 'i.pinimg.com',
      },
      {
        protocol: "https",
        hostname: "otodriver.com",
      },
      {
        protocol: "https",
        hostname: "p16-oec-va.ibyteimg.com",
      },
      {
        protocol: "https",
        hostname: "cdn0-production-images-kly.akamaized.net",
      },
      {
        protocol: "https",
        hostname: "filebroker-cdn.lazada.co.id",
      },
      {
        protocol: "https",
        hostname: "ayonaikbis.com",
      },
      {
        protocol: "https",
        hostname: "cdn.idntimes.com",
      },
      {
        protocol: "https",
        hostname: "img.okezone.com",
      },
      {
        protocol: "https",
        hostname: "www.hijup.com",
      },
      {
      protocol: "https",
      hostname: "**",
    },
    ],
  },
};

export default nextConfig;
