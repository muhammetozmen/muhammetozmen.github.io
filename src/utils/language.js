// Dil, <html lang> üzerinde tutulur ve `languagechange` olayıyla yayınlanır (her Astro adası ayrı React kökü olduğu için).
export const LANGUAGE_EVENT = "languagechange"
export const SUPPORTED_LANGUAGES = ["tr", "en"]

export const readLanguage = () => {
  if (typeof document === "undefined") return "tr"
  return document.documentElement.lang === "en" ? "en" : "tr"
}
