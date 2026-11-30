import React, { useState } from "react"
import Card from "./atoms/Card"
import Fade from "./animations/Fade"
import Modal from "./Modal"
import { useLanguage } from "../contexts/LanguageContext"
import { getText } from "../utils/i18n"
import { sections } from "../data/i18n"
import { education } from "../data/education"
import "../styles/education.scss"

// Eğitim kartları + detay penceresi. Veri: src/data/education.js
const Education = () => {
  const { language } = useLanguage()
  const [openModal, setOpenModal] = useState(false)
  const [id, setId] = useState(0)

  return (
    <section className="section" id="education" aria-labelledby="education-heading">
      <div className="container">
        <Fade bottom distance="20px">
          <h2 id="education-heading">{getText(sections.education, language)}</h2>
        </Fade>
        <div className="education-wrapper">
          <div className="grid">
            {education.map((school, index) => (
              <Fade bottom distance="20px" key={getText(school.title, "tr")} style={{ display: "block" }}>
                <Card
                  id={index}
                  heading={getText(school.title, language)}
                  subtitle={getText(school.date, language)}
                  paragraph={getText(school.para, language)}
                  imgUrl={school.imageSrc}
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
              items={education}
              onPrevious={() => setId((i) => Math.max(0, i - 1))}
              onNext={() => setId((i) => Math.min(education.length - 1, i + 1))}
            />
          )}
        </div>
      </div>
    </section>
  )
}

export default Education
