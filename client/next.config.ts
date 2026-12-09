import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const internalHost = process.env.TAURI_DEV_HOST ?? "127.0.0.1";

const nextConfig: NextConfig = {
  // Tauri embeds the generated static site and does not run a Next.js server.
  output: "export",
  trailingSlash: true,
  images: {
    // The image optimizer requires a server, which is unavailable in a bundle.
    unoptimized: true,
  },
  // The dev webview loads from Next.js; production assets are bundled by Tauri.
  assetPrefix: isProd ? undefined : `http://${internalHost}:3000`,
  // Tauri loads the dev webview from 127.0.0.1, so allow its HMR requests.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  // Use the TypeScript API because this project is executed through Bun.
  experimental: {
    useTypeScriptCli: false,
  },
};

export default nextConfig;
