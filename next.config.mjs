/** @type {import('next').NextConfig} */
// Hybrid/Node deployment (Hostinger Business Node.js app). The /api/submit route needs the Node runtime.
const indexable = process.env.NEXT_PUBLIC_INDEXABLE === "true"; // set to "true" on launch day
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return indexable ? [] : [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive, nosnippet, noimageindex" }] }];
  },
};
export default nextConfig;
