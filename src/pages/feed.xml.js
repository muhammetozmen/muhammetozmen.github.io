// RSS beslemesi (/feed.xml). Başlık ve özet TR; bağlantılar yazının gerçek adresi.
import rss from "@astrojs/rss"
import { getPosts, postUrl } from "../utils/content"
import { SITE_URL, name } from "../data/site"

export async function GET(context) {
  const posts = await getPosts()
  return rss({
    title: name.tr,
    description: "Muhammet Özmen: yazılar",
    site: context.site ?? SITE_URL,
    items: posts.map((p) => ({
      title: p.data.title.tr,
      description: p.data.summary.tr,
      pubDate: p.data.date,
      link: postUrl(p),
    })),
  })
}
