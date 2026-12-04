// Site ayarları. Alan adı değişirse yalnızca `site` satırını güncelle.
import { defineConfig } from "astro/config"
import react from "@astrojs/react"
import sitemap from "@astrojs/sitemap"
import { readdirSync } from "node:fs"
import { SITE_URL } from "./src/data/siteUrl.js"

// Eski /writing/YYYY/slug/ adresleri yeni /blog/YYYY/slug/ adresine yönlenir.
// shortcut: dinamik yönlendirme Astro'da desteklenmediği için yazı dosyalarından üretilir; yalnızca eski sitedeki adresler için gerekir, yeni yazılar da zararsızca eklenir.
const postRedirects = Object.fromEntries(
  readdirSync("./src/content/blog")
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((f) => {
      const [, year, slug] = f.match(/^(\d{4})-\d{2}-\d{2}-(.+)\.md$/)
      return [`/writing/${year}/${slug}`, `/blog/${year}/${slug}`]
    })
)

export default defineConfig({
  site: SITE_URL,
  integrations: [react(), sitemap({ filter: (page) => !page.includes("/404") })],
  build: { format: "directory" },
  // Kod blokları: açık temada github-light, koyu temada github-dark (CSS değişkeni ile, styles/mains.scss).
  markdown: {
    shikiConfig: { themes: { light: "github-light", dark: "github-dark" } },
  },
  redirects: { "/writing": "/blog", ...postRedirects },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          api: "modern-compiler",
          silenceDeprecations: ["import", "global-builtin", "if-function"],
        },
      },
    },
  },
})
