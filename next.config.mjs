/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Serve the raw Unsplash URLs to the browser instead of proxying them
    // through the Next.js image optimizer. This keeps the placeholder imagery
    // visible in sandboxed/preview environments whose server-side network is
    // restricted, and on any host without configuring an optimizer allowlist.
    // Flip this to `false` once real, self-hosted photography is in place.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;
