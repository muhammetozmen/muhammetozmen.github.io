import React from "react"
import { useLanguage } from "../contexts/LanguageContext"
import "../styles/languageToggle.scss"

// Düğme, geçilecek dili gösterir (TR iken "EN").
const LanguageToggle = () => {
  const { language, toggleLanguage } = useLanguage()

  return (
    <button
      className="language-toggle"
      onClick={toggleLanguage}
      type="button"
      aria-label={language === "tr" ? "Switch language to English" : "Dili Türkçe yap"}
    >
      <span className="active-lang">{language === "tr" ? "EN" : "TR"}</span>
    </button>
  )
}

export default LanguageToggle
