import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Lets a phone on the same wifi load dev assets (chunks, /_next/image).
  // Dev only — has no effect on the production build.
  allowedDevOrigins: ["192.168.3.155"],
};

export default nextConfig;
