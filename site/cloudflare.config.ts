import { defineConfig } from "cf/config";

// Static-assets-only Worker. `bun run deploy` runs `astro build`, then
// `cf deploy ./dist`, which still reads the name, domain and assets settings here.
export default defineConfig({
  worker: {
    name: "iamyhr-skills",
    compatibilityDate: "2026-12-01",
    domains: ["skills.iamyhr.com"],
    assets: {
      notFoundHandling: "404-page",
    },
  },
});
