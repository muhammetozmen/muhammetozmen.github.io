// Çok dilli metin yardımcıları. Çevrilen her alan { tr, en } nesnesidir; düz string her dilde aynı sayılır.
export const LANGS = ["tr", "en"]

export const getText = (textObj, language = "tr") => {
  if (typeof textObj === "string") return textObj
  if (textObj && typeof textObj === "object") {
    return textObj[language] || textObj.tr || textObj.en || Object.values(textObj)[0] || ""
  }
  return textObj || ""
}

// Vite görselleri { src, ... } nesnesi verir; bileşenler URL bekler.
export const resolveAsset = (asset) => {
  if (!asset) return ""
  if (typeof asset === "string") return asset
  return typeof asset.src === "string" ? asset.src : ""
}
