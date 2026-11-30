import React from "react"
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
  const { hero } = project
  const title = getText(project.title, language)

  return (
    <div id="hero-project" className="hero-project-embed">
      <div>
        <Fade bottom distance="20px">
          <div className="hero-project-header">
            <h3 id="hero-project-heading">{getText(sections.heroProject, language)}</h3>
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

        </div>
      </div>
    </div>
  )
}

export default HeroProject
