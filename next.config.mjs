/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  async redirects() {
    return [
      { source: "/:path*", has: [{ type: "host", value: "www\\.maltiquran\\.com" }], destination: "https://maltiquran.com/:path*", permanent: true },
      { source: "/:path*", has: [{ type: "host", value: "hadith\\.maltiquran\\.com" }], destination: "https://www.hadith.to/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
