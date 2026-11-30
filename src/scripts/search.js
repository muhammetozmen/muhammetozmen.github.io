// Blog sayfası araması: yazdıkça filtreler ve sıralar. Dizin #post-index JSON'undan ilk aramada kurulur.
import { fold, score } from "../utils/search"

const input = document.getElementById("post-search")
if (input) {
  let index = null
  const load = () =>
    (index ??= new Map(
      JSON.parse(document.getElementById("post-index")?.textContent || "[]").map((p) => [
        p.url,
        {
          kw: fold(`${p.keywords.tr} ${p.keywords.en}`),
          title: fold(`${p.title.tr} ${p.title.en}`),
          body: fold(`${p.text.tr} ${p.text.en}`),
        },
      ])
    ))
  const sections = [...document.querySelectorAll(".postcat")]
  sections.forEach((sec) => sec.querySelectorAll("[data-url]").forEach((e, i) => (e.dataset.order = String(i))))

  input.addEventListener("input", () => {
    const terms = fold(input.value).split(/\s+/).filter(Boolean)
    const posts = terms.length ? load() : null
    let visible = 0
    for (const sec of sections) {
      const cards = [...sec.querySelectorAll("[data-url]")]
      const scored = cards.map((e) => ({
        e,
        s: posts ? score(posts.get(e.dataset.url) ?? { kw: "", title: "", body: "" }, terms) : 1,
      }))
      scored.sort((a, b) => b.s - a.s || Number(a.e.dataset.order) - Number(b.e.dataset.order))
      let shown = 0
      for (const { e, s } of scored) {
        e.hidden = s === 0
        if (s) shown++
        e.parentElement.append(e)
      }
      sec.hidden = terms.length > 0 && shown === 0
      visible += shown
    }
    document.getElementById("no-results")?.toggleAttribute("hidden", !terms.length || visible > 0)
  })
}
