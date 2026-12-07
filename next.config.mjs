/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return {
      // Serve the static landing page (public/index.html) at the root URL
      beforeFiles: [{ source: '/', destination: '/index.html' }],
    }
  },
}

export default nextConfig
