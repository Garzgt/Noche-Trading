/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ylilxzkvrygguoundjmy.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
    ],
  },
  
  // Optimize CSS loading to reduce preload warnings
  experimental: {
    optimizeCss: true,
  },
}

export default nextConfig