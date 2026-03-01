/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['81.2.236.129'],
    remotePatterns: [
      {
        protocol: 'http',
        hostname: '81.2.236.129',
        port: '8088',
        pathname: '/assets/**',
      },
    ],
  },
  // Add experimental features to help with hydration
  experimental: {
    // This can help with hydration mismatches
    optimizePackageImports: ['lucide-react'],
  },
  // Add headers to prevent some browser extension interference
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig 