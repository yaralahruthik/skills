import cloudflare from "@astrojs/cloudflare";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import { site } from "./src/site";

export default defineConfig({
  site: site.url,
  // Without this, Cloudflare creates a storage database the site never uses.
  session: false,
  // Astro's developer toolbar would sit on top of the design picker.
  devToolbar: { enabled: false },
  adapter: cloudflare({ imageService: "compile" }),
  vite: { plugins: [tailwindcss()] },
  integrations: [
    // Pages that search engines should skip: designs being compared, and form results.
    sitemap({ filter: (page) => !/^\/(prototypes|form-result)\//.test(new URL(page).pathname) }),
  ],
});
