import type { NextConfig } from "next";
import path from "node:path";

// Player photos are served from Supabase Storage; let next/image resize them.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
    remotePatterns: supabaseUrl
      ? [new URL(`${supabaseUrl}/storage/v1/object/public/player-photos/**`)]
      : [],
  },
  async redirects() {
    // Sponsors were folded into the Club page.
    return [{ source: "/sponsors", destination: "/club#partners", permanent: true }];
  },
};

export default nextConfig;
