/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/projeler/guncel", destination: "/projeler", permanent: true },
      { source: "/projeler/tamamlanan", destination: "/projeler", permanent: true },
      // Martı Konakları tekrar eden kaydı kaldırıldı
      { source: "/projeler/tamamlanan/fenerbahce-apt-58", destination: "/projeler/tamamlanan/fenerbahce-apt-marti", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "unpkg.com",
      },
    ],
  },
};

export default nextConfig;
