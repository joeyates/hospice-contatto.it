/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,
  // Render pages one at a time to stay within DatoCMS rate limits
  experimental: {
    cpus: 1,
    staticGenerationMaxConcurrency: 1
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.datocms-assets.com',
        pathname: '/92208/**',
      }
    ]
  }
}

module.exports = nextConfig
