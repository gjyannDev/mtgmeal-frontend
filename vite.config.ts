import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vitest/config";
import { compression } from "vite-plugin-compression2";
import { imagetools } from "vite-imagetools";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    imagetools({
      defaultDirectives: (url) => {
        const ext = url.pathname.split(".").pop()?.toLowerCase();
        if (ext === "jpg" || ext === "jpeg" || ext === "png") {
          return new URLSearchParams("format=webp&quality=80");
        }
        return new URLSearchParams();
      },
    }),
    compression({ algorithms: ["gzip"], exclude: /\.(br)$/ }),
    compression({ algorithms: ["brotliCompress"], exclude: /\.(gz)$/ }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom", "react-router-dom"],
          "vendor-query": ["@tanstack/react-query"],
          "vendor-table": ["@tanstack/react-table"],
          "vendor-ui": [
            "lucide-react",
            "class-variance-authority",
            "clsx",
            "tailwind-merge",
          ],
          "vendor-charts": ["recharts"],
          "vendor-pdf": ["@react-pdf/renderer"],
          "vendor-maps": ["leaflet", "react-leaflet"],
          "vendor-form": ["react-hook-form", "@hookform/resolvers", "zod"],
        },
      },
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/__test__/setup.ts",
    globals: true,
  },
});
