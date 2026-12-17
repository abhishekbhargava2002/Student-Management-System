/** @type {import('next').NextConfig} */

const nextConfig = {
  async rewrites() {
    return [
      { source: '/api/:path*', destination: `${process.env.BACKEND_URL}/:path*` },
    ];
  },
};

module.exports = nextConfig; // use "export default" if your file uses ES modules