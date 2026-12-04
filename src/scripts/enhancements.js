// İstemci betikleri: kaydırınca belirme, video otomatik oynatma, portföy <details> açma, arama, resim görüntüleyici.
import { LANGUAGE_EVENT, readLanguage } from "../utils/language"
import { observeVideo } from "../utils/videoPlayback"
import "./search.js"
import "./viewer.js"
import "./codeCopy.js"

const updateLanguageAttributes = () => {
  const language = readLanguage()
  document.querySelectorAll("[data-aria-label-en]").forEach((element) => {
    const label = element.dataset[language === "en" ? "ariaLabelEn" : "ariaLabelTr"]
    if (label) element.setAttribute("aria-label", label)
  })
}

const revealOnScroll = () => {
  const elements = document.querySelectorAll(".fade-in-section")
  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"))
    return
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible")
          observer.unobserve(entry.target)
        }
      })
    },
    { rootMargin: "0px 0px -80px 0px" }
  )
  elements.forEach((element) => observer.observe(element))
}

const showVideoFallback = (video) => {
  const fallback = document.createElement("div")
  fallback.className = `${video.className} video-fallback`
  fallback.setAttribute("role", "img")
  fallback.setAttribute("aria-label", video.getAttribute("aria-label") || "")
  const text = document.createElement("span")
  text.textContent = readLanguage() === "en" ? video.dataset.fallbackEn : video.dataset.fallbackTr
  fallback.appendChild(text)
  video.replaceWith(fallback)
}

const autoplayViewportVideos = () => {
  document.querySelectorAll("video[data-viewport-video]").forEach((video) => {
    if (video.error) return showVideoFallback(video)
    const stopObserving = observeVideo(video)
    video.addEventListener("error", () => { stopObserving(); showVideoFallback(video) }, { once: true })
  })
}

// Portföy: adresteki #hash ya da atlama linki kapalı <details> bölümünü açar.
const openSection = (id) => {
  const el = document.getElementById(id)
  if (el instanceof HTMLDetailsElement) el.open = true
}
const openFromHash = () => openSection(location.hash.slice(1))

updateLanguageAttributes()
window.addEventListener(LANGUAGE_EVENT, updateLanguageAttributes)
window.addEventListener("hashchange", openFromHash)
document.addEventListener("click", (e) => {
  const a = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null
  if (a) openSection(a.getAttribute("href").slice(1))
})
openFromHash()
revealOnScroll()
autoplayViewportVideos()
