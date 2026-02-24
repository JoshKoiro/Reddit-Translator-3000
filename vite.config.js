import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  // Copy everything from public/ to dist/
  publicDir: "public",

  build: {
    outDir: "dist",
    // Don't hash the filenames so they match the manifest
    rollupOptions: {
      input: {
        content: resolve(__dirname, "src/content/content.js"),
      },
      output: {
        entryFileNames: "[name].js",
        // Prevent chunk splitting for the content script
        inlineDynamicImports: true,
      },
    },
  },
});
