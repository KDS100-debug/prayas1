import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  pageExtensions: ['ts', 'tsx'],
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/pages/school/school.html', destination: '/school', permanent: true },
    ];
  },
};

export default nextConfig;
