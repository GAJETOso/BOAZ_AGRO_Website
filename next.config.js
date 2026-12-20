/** @type {import('next').NextConfig} */
const photoCache = "public, max-age=604800, stale-while-revalidate=86400";

const nextConfig = {
  // Same caching on Vercel as public/_headers gives on Cloudflare.
  async headers() {
    return [{ source: "/:file(.*\\.(?:avif|webp|jpg))", headers: [{ key: "Cache-Control", value: photoCache }] }];
  },
};

module.exports = nextConfig;
