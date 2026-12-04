import React from "react";
import ViewportVideo from "./ViewportVideo";
import { isVideoFile } from "../../utils/media";
import { useLanguage } from "../../contexts/LanguageContext";
import { getText } from "../../utils/i18n";
import { buttons } from "../../data/i18n";

const Card = ({
  id,
  heading,
  subtitle,
  paragraph,
  imgUrl,
  setOpenModal,
  setId,
}) => {
  const { language } = useLanguage();
  const isVideo = isVideoFile(imgUrl);

  const openCardModal = () => {
    setId(id);
    setOpenModal(true);
  };

  return (
    <article className="card">
      <div className="card-media" aria-hidden="true">
        {isVideo ? (
          <ViewportVideo
            src={imgUrl}
            alt={heading}
            className="card-media-element"
          />
        ) : (
          <img
            src={imgUrl}
            alt=""
            className="card-media-element"
            loading="lazy"
          />
        )}
      </div>

      <div className="content">
        {subtitle && <p className="card-meta">{subtitle}</p>}
        <h3 className="header">{heading}</h3>
        <p className="text">{paragraph}</p>

        <button
          onClick={openCardModal}
          type="button"
          className="btn"
          aria-label={`${getText(buttons.explore, language)}: ${heading}`}
        >
          {getText(buttons.explore, language)}
        </button>
      </div>
    </article>
  );
};

export default Card;
