import createNextIntlPlugin from 'next-intl/plugin';

/** @type {import('next').NextConfig} */
const nextConfig = {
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
  experimental: { serverActions: true},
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

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
