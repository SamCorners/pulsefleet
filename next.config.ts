import type { NextConfig } from "next";

// `npm run build:static` produces a fully static site in /out (no server needed).
// The default build keeps a Node server so you can add API routes later.
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(isStatic ? { output: "export", trailingSlash: true, images: { unoptimized: true } } : {}),
};

export default nextConfig;
