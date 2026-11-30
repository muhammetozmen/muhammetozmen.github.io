import { useSyncExternalStore } from "react"
import { LANGUAGE_EVENT, SUPPORTED_LANGUAGES, readLanguage } from "../utils/language"

const subscribe = (callback) => {
  window.addEventListener(LANGUAGE_EVENT, callback)
  return () => window.removeEventListener(LANGUAGE_EVENT, callback)
}

export const setLanguage = (nextLanguage) => {
  if (typeof window === "undefined") return
  if (!SUPPORTED_LANGUAGES.includes(nextLanguage)) return
  if (readLanguage() === nextLanguage) return

  document.documentElement.lang = nextLanguage
  try {
    window.localStorage.setItem("lang", nextLanguage)
  } catch (e) {}
  window.dispatchEvent(new CustomEvent(LANGUAGE_EVENT, { detail: nextLanguage }))
}

export const useLanguage = () => {
  const language = useSyncExternalStore(subscribe, readLanguage, () => "tr")
  return {
    language,
    setLanguage,
    toggleLanguage: () => setLanguage(language === "tr" ? "en" : "tr"),
    isTurkish: language === "tr",
    isEnglish: language === "en",
  }
}
