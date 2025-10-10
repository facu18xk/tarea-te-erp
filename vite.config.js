import { defineConfig } from "vite";

export default defineConfig({
  base: "https://facu18xk.github.io/tarea-te-erp/",
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: "dist",
    sourcemap: true,
  },
});
