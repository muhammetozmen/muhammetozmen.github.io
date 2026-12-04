// Yapay zekâ tarayıcıları için site özeti (/llms.txt). Sayfalar nav.js'ten, yazılar koleksiyondan.
import { getPosts, postUrl } from "../utils/content"
import { navItems } from "../data/nav"
import { nav } from "../data/i18n"
import { SITE_URL, name, seo } from "../data/site"

export async function GET() {
  const posts = (await getPosts()).slice(0, 10)
  const lines = [
    `# ${name.en}`,
    "",
    `> ${seo.description.en}`,
    "",
    "Every page is bilingual (Turkish and English) at a single URL. / Her sayfa tek adreste iki dillidir (Türkçe ve İngilizce).",
    "",
    "## Pages",
    ...navItems.map((i) => `- [${nav[i.key].en}](${i.external ? i.url : SITE_URL + i.url})`),
    "",
    "## Recent writing",
    ...posts.map((p) => `- [${p.data.title.en}](${SITE_URL}${postUrl(p)}): ${p.data.summary.en}`),
    "",
    "## Feed",
    `- [RSS](${SITE_URL}/feed.xml)`,
    "",
  ]
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
