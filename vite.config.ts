import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode, isSsrBuild }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  ssr: {
    // Bundle CJS-heavy UI libraries cleanly for Node SSR prerendering
    noExternal: ["react-helmet-async"],
  },
  build: {
    // Increase the warning threshold so the dev console is clean
    chunkSizeWarningLimit: 600,
    rollupOptions: isSsrBuild
      ? undefined
      : {
          output: {
            manualChunks: {
              // Core React runtime
              "vendor-react": ["react", "react-dom", "react-router-dom"],
              // Form validation
              "vendor-zod": ["zod"],
              // UI primitives
              "vendor-ui": [
                "@radix-ui/react-accordion",
                "@radix-ui/react-dialog",
                "@radix-ui/react-label",
                "@radix-ui/react-slot",
                "@radix-ui/react-toast",
              ],
              // Lucide icons (large)
              "vendor-icons": ["lucide-react"],
              // Helmet for SEO
              "vendor-helmet": ["react-helmet-async"],
            },
          },
        },
  },
}));
