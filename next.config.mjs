/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "charcoallabs.com" }],
        destination: "https://www.charcoallabs.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
