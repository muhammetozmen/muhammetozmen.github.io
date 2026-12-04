// Kod bloklarına "Kopyala / Copy" düğmesi ekler. Panoya yazma başarısızsa düğme metni değişmez.
const LABEL = { tr: ["Kopyala", "Kopyalandı"], en: ["Copy", "Copied"] }

const lang = () => (document.documentElement.lang === "en" ? "en" : "tr")

document.querySelectorAll(".entry-content pre.astro-code").forEach((pre) => {
  const wrap = document.createElement("div")
  wrap.className = "code-wrap"
  pre.before(wrap)
  wrap.append(pre)

  const btn = document.createElement("button")
  btn.type = "button"
  btn.className = "copy-btn"
  btn.textContent = LABEL[lang()][0]
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(pre.innerText)
      btn.textContent = LABEL[lang()][1]
      setTimeout(() => (btn.textContent = LABEL[lang()][0]), 1500)
    } catch (e) {}
  })
  wrap.append(btn)
})
