import { defineConfig } from "astro/config";
import react from "@astrojs/react";

export default defineConfig({
  site: "https://mfazaa.my.id",
  srcDir: "./src",
  publicDir: "./public",
  output: "static",
  trailingSlash: "always",
  integrations: [react()],
  server: { host: "127.0.0.1" },
  vite: {
    css: { postcss: { plugins: [] } },
    build: {
      // Let small route styles travel with the HTML instead of delaying the router swap.
      assetsInlineLimit(file, content) {
        if (file.endsWith(".css")) return content.byteLength <= 8 * 1024;
      },
    },
  },
});
