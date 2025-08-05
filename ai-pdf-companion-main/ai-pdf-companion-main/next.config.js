/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer }) => {
    // Handle canvas module
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        canvas: false,
        encoding: false,
        stream: false,
        zlib: false,
        fs: false,
        path: false,
        crypto: false,
      }
    }

    // Add rule for PDF.js worker
    config.module.rules.push({
      test: /pdf\.worker\.(min\.)?js/,
      type: 'asset/resource',
      generator: {
        filename: 'static/chunks/[name].[hash][ext]',
      },
    })

    return config
  },
  // Add experimental features for better PDF.js support
  experimental: {
    esmExternals: 'loose',
  },
  // Add transpilePackages for PDF.js
  transpilePackages: ['pdfjs-dist'],
}

module.exports = nextConfig 