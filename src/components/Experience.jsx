import React, { useState } from "react"
import Card from "./atoms/Card"
import Fade from "./animations/Fade"
import Modal from "./Modal"
import { useLanguage } from "../contexts/LanguageContext"
import { getText } from "../utils/i18n"
import { experience } from "../data/experience"
import "../styles/education.scss"

// Deneyim kartları + detay penceresi (ana sayfada Projects.jsx içinde, /portfolio/ sayfasında tek başına). Veri: src/data/experience.js
const Experience = () => {
  const { language } = useLanguage()
  const [openModal, setOpenModal] = useState(false)
  const [id, setId] = useState(0)

  return (
    <div className="education-wrapper">
      <div className="grid">
        {experience.map((job, index) => (
          <Fade bottom distance="20px" key={`${getText(job.title, "tr")}-${index}`} style={{ display: "block" }}>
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
