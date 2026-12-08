import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  base: process.env.BASE_PATH || "/",
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, "index.html"),
        ladies: resolve(import.meta.dirname, "ladies/index.html"),
        watch: resolve(import.meta.dirname, "watch/index.html"),
        join: resolve(import.meta.dirname, "join/index.html"),
        book: resolve(import.meta.dirname, "book/index.html"),
      },
    },
  },
});
