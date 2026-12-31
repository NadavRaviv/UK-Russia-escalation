import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    lib: {
      entry: "src/main.tsx",
      name: "UKRUAffectUI",
      formats: ["iife"],
      fileName: () => "ukru-affectui.js",
    },
    outDir: "js",
    emptyOutDir: false,
    cssCodeSplit: false,
    sourcemap: false,
    rollupOptions: {
      output: {
        assetFileNames: "ukru-affectui.css",
      },
    },
  },
});
