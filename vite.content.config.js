import { defineConfig } from "vite";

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
    build: {
      outDir: `dist/${browser}`,
      emptyOutDir: false,
      rollupOptions: {
        input: "src/ImportContent.ts",
        output: {
          entryFileNames: "content.js",
          format: "iife",
        },
      },
    },
  };
});
