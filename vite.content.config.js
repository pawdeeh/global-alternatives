import { defineConfig } from "vite";

export default defineConfig({
  build: {
    emptyOutDir: false,  
    rollupOptions: {
      input: "src/ImportContent.ts",
      output: {
        entryFileNames: "content.js",
        format: "iife",  // IIFE to avoid import errors in content scripts
      },
    },
  },
});
