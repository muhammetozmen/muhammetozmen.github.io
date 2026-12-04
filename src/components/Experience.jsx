import React, { useState } from "react"
import Card from "./atoms/Card"
import Fade from "./animations/Fade"
import Modal from "./Modal"
import { labels } from "../data/i18n"
import { useLanguage } from "../contexts/LanguageContext"
import { getText } from "../utils/i18n"
import { experience } from "../data/experience"
import "../styles/education.scss"
import "../styles/heroProject.scss"

// Deneyim kartları + detay penceresi (ana sayfada HeroProject ve /portfolio/ sayfasında). Veri: src/data/experience.js
const Experience = ({ showCurrent = false }) => {
  const { language } = useLanguage()
  const [openModal, setOpenModal] = useState(false)
  const [id, setId] = useState(0)

  const current = showCurrent ? experience.find((j) => j.current) : null
  const rest = experience.map((job, index) => ({ job, index })).filter(({ job }) => job !== current)

  return (
    <div className="education-wrapper">
      {current && (
        <div className="hero-project-section">
          <Fade>
            <div className="hero-project-featured-showcase">
              <div className="hero-project-featured-media">
                <img src={current.imageSrc} alt={getText(current.title, language)} className="hero-project-media-element" loading="lazy" />
              </div>
              <div className="hero-project-featured-copy">
                <span className="hero-project-eyebrow-pill">{getText(labels.current, language)}</span>
                <h3>{getText(current.position, language)}</h3>
                <p>{getText(current.title, language)} · {getText(current.date, language)}</p>
                <ul className="hero-project-impact-list">
                  {current.description.map((d, i) => (
                    <li key={i}>{getText(d, language)}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Fade>
        </div>
      )}
      {current && <div className="exp-divider" aria-hidden="true" />}
      <div className={current ? "grid exp-grid-pair" : "grid"}>
        {rest.map(({ job, index }) => (
          <Fade key={`${getText(job.title, "tr")}-${index}`} style={{ display: "block" }}>
            <Card
              id={index}
              heading={getText(job.position, language)}
              subtitle={`${getText(job.title, language)} · ${getText(job.date, language)}`}
              paragraph={getText(job.para, language)}
              imgUrl={job.imageSrc}
              setOpenModal={setOpenModal}
              setId={setId}
            />
          </Fade>
        ))}
      </div>
      {openModal && (
        <Modal
          closeModal={setOpenModal}
          id={id}
          items={experience}
          onPrevious={() => setId((i) => Math.max(0, i - 1))}
          onNext={() => setId((i) => Math.min(experience.length - 1, i + 1))}
        />
      )}
    </div>
  )
}

export default Experience
