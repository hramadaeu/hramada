import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";

export default defineConfig({
  site: "https://hramada.eu",
  adapter: vercel(),
  integrations: [react(), sitemap()],
});
