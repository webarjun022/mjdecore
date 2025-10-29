/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // Disable React Strict Mode to prevent double rendering in development
  experimental: {
    // This will help with hydration mismatches
    reactRoot: true,
    // Enable concurrent features
    concurrentFeatures: true,
    // Disable server components (temporarily)
    serverComponents: false,
  },
  compiler: {
    // Enables the styled-components SWC transform
    styledComponents: true,
  },
  webpack: (config, { isServer }) => {
    if (isServer) {
      // Handle server-side canvas if needed
      config.externals = [...config.externals, { canvas: 'canvas' }];
    }
    return config;
  },
  images: {
    domains: ['images.unsplash.com', 'source.unsplash.com'],
  },
};

module.exports = nextConfig;
