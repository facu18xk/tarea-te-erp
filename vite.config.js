import { defineConfig } from "vite";

export default defineConfig({
  base: "/tarea-te-erp/",
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: "dist",
    sourcemap: true,
  },
});
