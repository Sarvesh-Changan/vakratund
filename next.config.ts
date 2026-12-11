import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";
import { legacyRedirects } from "./src/config/legacy-redirects";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  serverExternalPackages: ["pg", "@prisma/adapter-pg"],
  images: {
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com", pathname: "/**" }],
  },
  redirects: async () => [
    ...legacyRedirects,
    { source: "/blog", destination: "/", permanent: true },
    { source: "/blog/:path*", destination: "/", permanent: true },
  ],
};

export default bundleAnalyzer({ enabled: process.env.ANALYZE === "true" })(nextConfig);
