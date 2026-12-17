/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '*.supabase.co' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  async redirects() {
    return [
      { source: '/apply', destination: '/account', permanent: true },
      { source: '/apply/', destination: '/account', permanent: true },
    ];
  },
};

export default nextConfig;
