import React, { useState } from "react"
import Fade from "./animations/Fade"
import ViewportVideo from "./atoms/ViewportVideo"
import { useLanguage } from "../contexts/LanguageContext"
import { getText } from "../utils/i18n"
import { isVideoFile } from "../utils/media"
import { sections, buttons } from "../data/i18n"
import "../styles/heroProject.scss"

// "Öne Çıkan Proje" vitrini (referanstaki NVIDIA bölümü). `project` düz JSON'dur (index.astro hazırlar):
// { url, title, summary, image, tags, year, github, hero: { impact, highlights, gallery } }
const Media = ({ src, alt }) =>
  isVideoFile(src) ? (
    <ViewportVideo src={src} alt={alt} className="hero-project-media-element" />
  ) : (
    <img src={src} alt={alt} className="hero-project-media-element" loading="lazy" />
  )

const HeroProject = ({ project }) => {
  const { language } = useLanguage()
  const [showAll, setShowAll] = useState(false)
  const { hero } = project
  const title = getText(project.title, language)

  return (
    <section className="section" id="hero-project" aria-labelledby="hero-project-heading">
      <div className="container">
        <Fade bottom distance="20px">
          <div className="hero-project-header">
            <h2 id="hero-project-heading">{getText(sections.heroProject, language)}</h2>
            <p className="hero-project-role-subtitle">
              {[...project.tags.slice(0, 3), project.year].join(" · ")}
            </p>
          </div>
        </Fade>

        <div className="hero-project-section">
          <Fade bottom distance="20px">
            <div className="hero-project-featured-showcase">
              <div className="hero-project-featured-media">
                <Media src={project.image} alt={title} />
              </div>
              <div className="hero-project-featured-copy">
                <span className="hero-project-eyebrow-pill">{getText(sections.heroProject, language)}</span>
                <h3>{title}</h3>
                <p>{getText(project.summary, language)}</p>

                <ul className="hero-project-impact-list">
                  {hero.impact.map((item, i) => (
                    <li key={i}>{getText(item, language)}</li>
                  ))}
                </ul>

                <div className="hero-project-tag-row">
                  {project.tags.map((tag) => (
                    <span key={tag} className="hero-project-tag">{tag}</span>
                  ))}
                </div>

                <div className="hero-project-tag-row">
                  <a className="primary-btn" href={project.url}>{getText(buttons.viewProject, language)}</a>
                  {project.github && (
                    <a className="secondary-btn" href={project.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                  )}
                </div>
              </div>
            </div>
          </Fade>

          <div className="hero-project-case-grid">
            {hero.highlights.map((item, i) => (
              <Fade bottom distance="20px" key={i}>
                <article className="hero-project-case-card">
                  {item.image && (
                    <div className="hero-project-case-media">
                      <img src={item.image} alt="" className="hero-project-media-element" loading="lazy" />
                    </div>
                  )}
                  <div className="hero-project-case-body">
                    <h3>{getText(item.title, language)}</h3>
                    <p>{getText(item.text, language)}</p>
                  </div>
                </article>
              </Fade>
            ))}
          </div>

          <div className="hero-project-gallery-toggle-wrap">
            <button
              type="button"
              className="hero-project-gallery-toggle"
              aria-expanded={showAll}
              aria-controls="hero-project-full-gallery"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll
                ? getText(buttons.showFewerImages, language)
                : `${getText(buttons.viewAllImages, language)} (${hero.gallery.length})`}
            </button>
          </div>

          {showAll && (
            <div id="hero-project-full-gallery" className="hero-project-gallery-grid">
              {hero.gallery.map((item) => (
                <article className="hero-project-gallery-card" key={item.src}>
                  <div className="hero-project-gallery-media">
                    <Media src={item.src} alt={getText(item.alt, language)} />
                  </div>
                  <div className="hero-project-gallery-body">
                    <p>{getText(item.alt, language)}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default HeroProject
