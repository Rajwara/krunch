/** @type {import('next').NextConfig} */
const nextConfig = {
  // The page drives the DOM imperatively with GSAP; avoid double-mounting effects in dev.
  reactStrictMode: false,
};

export default nextConfig;
