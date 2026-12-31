import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/Jack-Etzion-v25p.pdf",
        headers: [
          {
            key: "Content-Disposition",
            value: 'inline; filename="Jack-Etzion-Resume.pdf"',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [{ source: "/admin", destination: "/admin/index.html", permanent: false }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
