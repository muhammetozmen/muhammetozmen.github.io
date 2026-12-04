import React from "react"
import LanguageToggle from "./LanguageToggle"
import ThemeToggle from "./ThemeToggle"
import { useLanguage } from "../contexts/LanguageContext"
import { getText } from "../utils/i18n"
import { nav } from "../data/i18n"
import { navItems } from "../data/nav"

// Aktif sayfa: Ana Sayfa tam eşleşir, diğerleri adres öneki ile.
const isActive = (url, pathname) =>
  url === "/" ? pathname === "/" : pathname.startsWith(url)

const Navbar = ({ pathname = "/" }) => {
  const { language } = useLanguage()

  return (
    <header className="site-header">
      <div className="container">
        <nav className="navbar-wrapper" aria-label={getText(nav.primary, language)}>
          <div className="left-nav">
            <a href="/resume/" className="nav-link resume-nav-link">
              {getText(nav.resume, language)}
            </a>
          </div>

          <div className="center-nav">
            <div className="links-wrapper">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.url}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="nav-link"
                  aria-current={isActive(item.url, pathname) ? "page" : undefined}
                >
                  {getText(nav[item.key], language)}
                </a>
              ))}
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
