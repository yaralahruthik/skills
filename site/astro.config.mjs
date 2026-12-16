// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  site: "https://skills.iamyhr.com",
  integrations: [
    starlight({
      title: "Hruthik Reddy Skills",
      description:
        "Agent skills by Hruthik Reddy, starting with copywriting skills inspired by Robert W. Bly's The Copywriter's Handbook.",
      favicon: "/favicon.ico",
      head: [
        { tag: "link", attrs: { rel: "apple-touch-icon", href: "/apple-touch-icon.png" } },
      ],
      customCss: ["@fontsource-variable/manrope", "./src/styles/brand.css"],
      components: {
        SiteTitle: "./src/components/SiteTitle.astro",
        Hero: "./src/components/Hero.astro",
      },
      social: [
        { icon: "github", label: "GitHub", href: "https://github.com/yaralahruthik/skills" },
        { icon: "external", label: "iamyhr.com", href: "https://iamyhr.com" },
      ],
      editLink: {
        baseUrl: "https://github.com/yaralahruthik/skills/edit/main/site/",
      },
      sidebar: [
        { label: "Start here", items: ["getting-started", "attribution"] },
        { label: "Copywriting", items: [{ autogenerate: { directory: "copywriting" } }] },
      ],
    }),
  ],
});
