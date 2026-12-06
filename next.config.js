/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
    unoptimized: true,
  },
  // Disable static generation for pages that need client-side features
  staticPageGenerationTimeout: 180,
  // Ensure proper trailing slash handling
  trailingSlash: false,
}

module.exports = nextConfig