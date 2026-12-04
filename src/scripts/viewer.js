// Ön izleyici: görsele tıklayınca tam ekran açılır. Aynı galerideki görseller arasında ok tuşları / düğmelerle gezilir.
// Kapat: × düğmesi, Esc veya arka plana tık. Kapsam: yazı/proje içeriği (.entry-content, .pics).
import "../styles/viewer.scss"

const IMAGE_FILE = /\.(png|jpe?g|gif|webp|svg)(\?.*)?$/i
const GROUP = ".entry-content, .pics"
let viewer = null
let opener = null
let items = []
let index = 0

const closeViewer = () => {
  viewer?.remove()
  viewer = null
  document.body.style.overflow = ""
  document.removeEventListener("keydown", onKey)
  if (opener instanceof HTMLElement) opener.focus()
}

const show = (i) => {
  index = (i + items.length) % items.length
  const { src, alt } = items[index]
  const img = viewer.querySelector("img")
  img.src = src
  img.alt = alt
  viewer.querySelector(".viewer-counter").textContent = items.length > 1 ? `${index + 1} / ${items.length}` : ""
  viewer.querySelectorAll(".viewer-nav").forEach((b) => (b.hidden = items.length < 2))
}

const onKey = (e) => {
  if (e.key === "Escape") closeViewer()
  else if (e.key === "ArrowRight") show(index + 1)
  else if (e.key === "ArrowLeft") show(index - 1)
  else if (e.key === "Tab") {
    e.preventDefault()
    viewer?.querySelector(".viewer-close")?.focus()
  }
}

const button = (cls, label, text, onClick) => {
  const b = document.createElement("button")
  b.type = "button"
  b.className = cls
  b.setAttribute("aria-label", label)
  b.textContent = text
  b.addEventListener("click", onClick)
  return b
}

const openViewer = (list, start) => {
  closeViewer()
  items = list
  opener = document.activeElement
  viewer = document.createElement("div")
  viewer.className = "viewer"
  viewer.setAttribute("role", "dialog")
  viewer.setAttribute("aria-modal", "true")
  viewer.setAttribute("aria-label", list[start].alt || "Image")
  const img = document.createElement("img")
  const counter = document.createElement("span")
  counter.className = "viewer-counter"
  const close = button("viewer-close", "Kapat / Close", "×", closeViewer)
  viewer.addEventListener("click", (e) => { if (e.target === viewer) closeViewer() })
  viewer.append(
    img,
    counter,
    button("viewer-nav viewer-prev", "Önceki / Previous", "‹", () => show(index - 1)),
    button("viewer-nav viewer-next", "Sonraki / Next", "›", () => show(index + 1)),
    close,
  )
  document.body.append(viewer)
  document.body.style.overflow = "hidden"
  document.addEventListener("keydown", onKey)
  show(start)
  close.focus()
}

document.addEventListener("click", (e) => {
  const img = e.target instanceof HTMLImageElement ? e.target : null
  const group = img?.closest(GROUP)
  if (!img || !group) return
  const link = img.closest("a")
  if (link && !IMAGE_FILE.test(link.getAttribute("href") || "")) return
  e.preventDefault()
  // Aynı galerideki tüm görseller sırayla gezilir.
  const imgs = [...group.querySelectorAll("img")].filter((i) => !i.classList.contains("thumb") && !i.closest(".certs"))
  const list = imgs.map((i) => ({ src: i.closest("a")?.href || i.currentSrc || i.src, alt: i.alt }))
  openViewer(list, Math.max(0, imgs.indexOf(img)))
})
