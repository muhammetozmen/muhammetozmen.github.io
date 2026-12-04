import React, { useEffect, useCallback, useState, useRef } from "react";
import ViewportVideo from "./atoms/ViewportVideo";
import { isVideoFile } from "../utils/media";
import { useLanguage } from "../contexts/LanguageContext";
import { getText } from "../utils/i18n";
import { buttons, modal as modalText } from "../data/i18n";
import "../styles/modal.scss";

const FOCUSABLE =
  'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';

// Kart detay penceresi. `items`: education.js / experience.js kayıtları; `id`: açık kaydın sırası.
export default function Modal({
  closeModal,
  id,
  items,
  totalItems = items.length,
  onPrevious,
  onNext,
}) {
  const { language } = useLanguage();
  const [isClosing, setIsClosing] = useState(false);
  const containerRef = useRef(null);
  const restoreFocusRef = useRef(null);

  const content = items[id];

  const title = getText(content.title, language);
  const position = content.position ? getText(content.position, language) : "";
  // Deneyimde başlık = pozisyon, üstte kurum; eğitimde başlık = okul adı.
  const role = position || title;
  const org = position ? title : "";

  const summary = getText(content.para, language);
  const dateLabel = getText(content.date, language).trim();
  const media = content.workImg || content.imageSrc;
  const externalUrl =
    content.url && content.url.startsWith("http") ? content.url : null;

  const hasPrevious = id > 0;
  const hasNext = id < totalItems - 1;

  const handleClose = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => {
      closeModal(false);
    }, 250);
  }, [closeModal]);

  const handlePrevious = useCallback(() => {
    if (onPrevious && id > 0) {
      onPrevious();
    }
  }, [onPrevious, id]);

  const handleNext = useCallback(() => {
    if (onNext && id < totalItems - 1) {
      onNext();
    }
  }, [onNext, id, totalItems]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrevious();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      } else if (e.key === "Tab" && containerRef.current) {
        const focusable = Array.from(
          containerRef.current.querySelectorAll(FOCUSABLE)
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [handlePrevious, handleNext, handleClose]);

  useEffect(() => {
    restoreFocusRef.current = document.activeElement;
    document.body.classList.add("modal-open");
    containerRef.current?.focus();

    return () => {
      document.body.classList.remove("modal-open");
      restoreFocusRef.current?.focus?.();
    };
  }, []);

  return (
    <>
      <div
        className={`modalBackground ${isClosing ? "closing" : ""}`}
        onClick={handleClose}
        aria-hidden="true"
      />
      <div
        className={`modalContainer ${isClosing ? "closing" : ""}`}
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-role"
        tabIndex={-1}
      >
        <div className="modal-topbar">
          <div className="modal-org">
            {content.imageSrc && (
              <span className="modal-org-logo">
                <img src={content.imageSrc} alt="" aria-hidden="true" loading="lazy" />
              </span>
            )}
            {org && <span className="modal-org-name">{org}</span>}
          </div>

          <div className="modal-topbar-actions">
            {totalItems > 1 && (
              <span className="modal-counter">
                {id + 1} / {totalItems}
              </span>
            )}
            <button
              className="modal-close"
              onClick={handleClose}
              aria-label={getText(buttons.close, language)}
              type="button"
            >
              <span aria-hidden="true">&#215;</span>
            </button>
          </div>
        </div>

        <div className="modal-heading">
          <h2 id="modal-role">{role}</h2>
          {dateLabel && <p className="modal-date">{dateLabel}</p>}
          {summary && <p className="modal-summary">{summary}</p>}
        </div>

        <div className="modal-body">
          <div className="modal-media-panel">
            {isVideoFile(media) ? (
              <ViewportVideo
                src={media}
                alt={role}
                className="modal-media"
              />
            ) : (
              <img
                src={media}
                alt={`${role}${org ? ` at ${org}` : ""}`}
                className="modal-media"
                loading="lazy"
              />
            )}
            {externalUrl && (
              <a
                className="modal-external-link"
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {getText(modalText.visitSite, language)}
              </a>
            )}
          </div>

          <div className="modal-highlights">
            <h3 className="modal-highlights-title">
              {getText(modalText.highlights, language)}
            </h3>
            <ol>
              {content.description.map((desc, index) => (
                <li key={index}>
                  <span className="modal-highlight-index" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span className="modal-highlight-text">
                    {desc.url ? (
                      <a href={desc.url}>{getText(desc, language)}</a>
                    ) : (
                      getText(desc, language)
                    )}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {totalItems > 1 && (
          <div className="modal-footer-nav">
            <button
              className="modal-nav-btn"
              onClick={handlePrevious}
              disabled={!hasPrevious}
              type="button"
            >
              <span aria-hidden="true">&#8249;</span>
              {getText(modalText.previous, language)}
            </button>
            <button
              className="modal-nav-btn"
              onClick={handleNext}
              disabled={!hasNext}
              type="button"
            >
              {getText(modalText.next, language)}
              <span aria-hidden="true">&#8250;</span>
            </button>
          </div>
        )}
      </div>
    </>
  );
}
