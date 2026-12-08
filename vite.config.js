import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { imagetools } from "vite-imagetools";
import path from "path";
import os from "os";
import sharp from "sharp";

// https://vitejs.dev/config/
export default defineConfig(({ command }) => {
  // sharp defaults to a single thread on glibc Linux. In dev, vite-imagetools
  // re-encodes every AVIF/WebP on each request, so use all cores there.
  if (command === "serve") sharp.concurrency(os.cpus().length);

  return {
    server: {
      host: "::",
      port: 8080,
    },
    build: {
      target: "es2019",
      // scripts/prerender-ssr.mjs reads the manifest to preload each page's code, then deletes it.
      manifest: true,
    },
    plugins: [
      react(),
      imagetools(),
    ],
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./src"),
      },
    },
  };
});