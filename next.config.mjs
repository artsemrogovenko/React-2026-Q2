/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  distDir: './dist',
  webpack: (config) => {
    config.watchOptions = {
      ignored: [
        '**/.*',
        '**/node_modules/**',
        '**/System Volume Information/**',
        '**/pagefile.sys',
        '**/DumpStack.log.tmp',
        '**/swapfile.sys',
      ],
    };
    return config;
  },
  sassOptions: {
    implementation: 'sass-embedded',
  },
  turbopack: {},
  transpilePackages: [],
  experimental: {},
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'rickandmortyapi.com',
        port: '',
        pathname: '/api/character/avatar/**',
        search: '',
      },
    ],
  },
};

export default nextConfig;
