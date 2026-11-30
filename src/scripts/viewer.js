// Resim görüntüleyici: .entry-content ve .pics içindeki görsele tıklayınca büyük açılır. Kapat: × düğmesi, Esc, arka plana tık.
// Görsel bir bağlantı içindeyse yalnızca bağlantı resim dosyasına gidiyorsa devralınır (YouTube vb. dış bağlantılara dokunulmaz).
import "../styles/viewer.scss"

const IMAGE_FILE = /\.(png|jpe?g|gif|webp|svg)(\?.*)?$/i
let viewer = null
let opener = null

const closeViewer = () => {
  viewer?.remove()
  viewer = null
  document.body.style.overflow = ""
  document.removeEventListener("keydown", onKey)
  if (opener instanceof HTMLElement) opener.focus()
}

// Tek odaklanabilir öğe kapatma düğmesi olduğundan Tab odağı orada tutmak yeter.
const onKey = (e) => {
  if (e.key === "Escape") closeViewer()
  else if (e.key === "Tab") {
    e.preventDefault()
    viewer?.querySelector("button")?.focus()
  }
}

const openViewer = (src, alt) => {
  closeViewer()
  opener = document.activeElement
  viewer = document.createElement("div")
  viewer.className = "viewer"
  viewer.setAttribute("role", "dialog")
  viewer.setAttribute("aria-modal", "true")
  viewer.setAttribute("aria-label", alt || "Image")
  const img = document.createElement("img")
  img.src = src
  img.alt = alt
  const close = document.createElement("button")
  close.type = "button"
  close.className = "viewer-close"
  close.setAttribute("aria-label", "Kapat / Close")
  close.textContent = "×"
  close.addEventListener("click", closeViewer)
  viewer.addEventListener("click", (e) => { if (e.target === viewer) closeViewer() })
  viewer.append(img, close)
  document.body.append(viewer)
  document.body.style.overflow = "hidden"
  document.addEventListener("keydown", onKey)
  close.focus()
}

document.addEventListener("click", (e) => {
  const img = e.target instanceof HTMLImageElement ? e.target : null
  if (!img || !img.closest(".entry-content, .pics")) return
  const link = img.closest("a")
  if (link && !IMAGE_FILE.test(link.getAttribute("href") || "")) return
  e.preventDefault()
  openViewer(link?.href || img.currentSrc || img.src, img.alt)
})
