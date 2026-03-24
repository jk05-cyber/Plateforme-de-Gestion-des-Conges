/** @type {import('next').NextConfig} */
const nextConfig = {
  // Force rebuild with timestamp
  generateBuildId: async () => {
    return `build-${Date.now()}`;
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Prevent webpack from bundling native/WASM packages — load them from node_modules at runtime
  serverExternalPackages: ['sql.js', 'better-sqlite3', 'bcryptjs'],
  // Only apply no-cache to API routes; static assets use normal caching
  headers: async () => [
    {
      source: '/api/:path*',
      headers: [
        {
          key: 'Cache-Control',
          value: 'no-cache, no-store, must-revalidate',
        },
      ],
    },
  ],
}

export default nextConfig
