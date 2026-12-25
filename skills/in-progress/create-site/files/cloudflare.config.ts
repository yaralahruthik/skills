import { bindings, defineConfig } from "cf/config";

// Settings for the site on Cloudflare. `cf` reads this file on every deploy.
export default defineConfig(({ isPreview, mode }) => ({
  worker: {
    name: "SITE_NAME",
    compatibilityDate: "COMPATIBILITY_DATE",
    // The free workers.dev address. launch-site turns this off at launch.
    workersDev: true,
    previewUrls: true,
    assets: { notFoundHandling: "404-page" },
    env: {
      // "true" on pull request previews and on this computer. Base.astro uses it to hide
      // them from search engines, and the contact form uses it to send no real email.
      IS_PREVIEW: bindings.text(isPreview || mode === "development" ? "true" : "false"),
    },
  },
}));
