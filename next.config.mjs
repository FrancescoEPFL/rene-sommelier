/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    // Queste variabili saranno disponibili a runtime
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
  },
  images: {
    domains: ['img.clerk.com'],
  },
  // Ottimizzazioni per Vercel
  swcMinify: true,
  reactStrictMode: true,
};

export default nextConfig;
