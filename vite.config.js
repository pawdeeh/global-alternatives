import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteStaticCopy } from "vite-plugin-static-copy";

function getBrowser(mode) {
  if (mode === "firefox") {
    return "firefox";
  }

  if (mode === "chrome" || mode === "development" || mode === "production") {
    return "chrome";
  }

  throw new Error(`Unsupported browser build mode: ${mode}`);
}

export default defineConfig(({ mode }) => {
  const browser = getBrowser(mode);

  return {
    base: "./",
    plugins: [
      react(),
      viteStaticCopy({
        targets: [
          {
            src: `manifests/${browser}.json`,
            dest: ".",
            rename: "manifest.json",
          },
          { src: "public/icon*.png", dest: "." },
        ],
      }),
    ],
    build: {
      outDir: `dist/${browser}`,
      rollupOptions: {
        input: {
          popup: "popup.html",
          background: "src/background.js",
        },
        output: {
          entryFileNames: "[name].js",
          chunkFileNames: "assets/[name]-[hash].js",
          assetFileNames: "assets/[name]-[hash][extname]",
          format: "es",
        },
      },
    },
  };
});
