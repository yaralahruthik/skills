// Merge these into `env` in cloudflare.config.ts. Keep what is already there.
// `isPreview` and `mode` come from the function that wraps the config, so `testing`
// and `testKeys` belong inside it.

// Cloudflare's published test keys, which always pass. Safe to commit.
const testing = isPreview || mode === "development";
const testKeys = { site: "1x00000000000000000000AA", secret: "1x0000000000000000000000000000000AA" };

const env = {
  // Shown to visitors when the form can't send. Use an address the user is happy to publish.
  PUBLIC_CONTACT: bindings.text("PUBLIC_EMAIL"),
  // Where messages arrive. Must be a verified destination address in Cloudflare.
  LEADS_TO: bindings.text("OWNER_EMAIL"),
  LEADS_FROM: bindings.text("website@DOMAIN"),
  // This binding can reach one address only, so the form can never email anyone else.
  EMAIL: bindings.sendEmail({ destinationAddress: "OWNER_EMAIL" }),
  TURNSTILE_SITE_KEY: bindings.text(testing ? testKeys.site : "REAL_SITE_KEY"),
  TURNSTILE_SECRET: testing ? bindings.text(testKeys.secret) : bindings.secret(),
  TURNSTILE_TEST_KEYS: bindings.text(testing ? "true" : "false"),
};
