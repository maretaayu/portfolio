/** @type {import('next').NextConfig} */
const nextConfig = {
  // Each language has its own URL so search engines can index both.
  i18n: {
    locales: ["id", "en"],
    defaultLocale: "id",
    localeDetection: false,
  },
  async redirects() {
    return [{ source: "/blog", destination: "/story", permanent: true }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.youtube.com",
      },
    ],
  },
};

export default nextConfig;
