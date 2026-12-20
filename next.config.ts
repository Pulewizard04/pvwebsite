/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // This portfolio is fully pre-renderable and can be hosted on static hosts
  // such as Netlify without a long-running Next.js server.
  output: "export",
  // Static exports do not include Next.js's server-side image optimizer.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
