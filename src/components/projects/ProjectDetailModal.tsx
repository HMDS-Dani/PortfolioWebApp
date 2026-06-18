'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import PortfolioImage from '@/components/ui/PortfolioImage';
import { getProjectImages } from '@/lib/projectImages';
import { useMounted } from '@/lib/useMounted';
import type { Project } from '@/types';
import { FiChevronLeft, FiChevronRight, FiExternalLink, FiGithub, FiX } from 'react-icons/fi';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const mounted = useMounted();
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(0);

  const images = project ? getProjectImages(project) : [];
  const hasImages = images.length > 0;
  const hasMultiple = images.length > 1;

  useEffect(() => {
    setActiveIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft' && hasMultiple) {
        setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
      }
      if (event.key === 'ArrowRight' && hasMultiple) {
        setActiveIndex((prev) => (prev + 1) % images.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, hasMultiple, images.length]);

  if (!mounted || !project) return null;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % images.length);

  const onTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0]?.clientX ?? 0;
  };

  const onTouchEnd = (event: React.TouchEvent) => {
    if (!hasMultiple) return;
    const delta = (event.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    if (delta > 48) goPrev();
    if (delta < -48) goNext();
  };

  return createPortal(
    <AnimatePresence>
      <motion.div
        className="project-modal"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22 }}
        onClick={onClose}
      >
        <motion.div
          className="project-modal__dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            className="project-modal__close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <FiX size={18} />
          </button>

          <div className="project-modal__layout">
            <div className={`project-modal__media${hasImages ? '' : ' project-modal__media--empty'}`}>
              {hasImages ? (
                <div
                  className="project-modal__carousel"
                  onTouchStart={onTouchStart}
                  onTouchEnd={onTouchEnd}
                >
                  <div className="project-modal__media-frame">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={`${project.id}-${activeIndex}`}
                        className="project-modal__carousel-slide"
                        initial={{ opacity: 0, x: 28 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -28 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <PortfolioImage
                          src={images[activeIndex]}
                          alt={`${project.title} screenshot ${activeIndex + 1}`}
                          width={1200}
                          height={900}
                          className="project-modal__image"
                          sizes="(max-width: 900px) 100vw, 60vw"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {hasMultiple && (
                    <div className="project-modal__carousel-controls">
                      <button
                        type="button"
                        className="project-modal__nav project-modal__nav--prev"
                        onClick={goPrev}
                        aria-label="Previous image"
                      >
                        <FiChevronLeft size={20} />
                      </button>
                      <div className="project-modal__dots" aria-hidden>
                        {images.map((_, index) => (
                          <button
                            key={`${project.id}-dot-${index}`}
                            type="button"
                            className={`project-modal__dot${index === activeIndex ? ' project-modal__dot--active' : ''}`}
                            onClick={() => setActiveIndex(index)}
                            aria-label={`Show image ${index + 1}`}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        className="project-modal__nav project-modal__nav--next"
                        onClick={goNext}
                        aria-label="Next image"
                      >
                        <FiChevronRight size={20} />
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="project-modal__media-empty">
                  <span>No preview image</span>
                </div>
              )}
            </div>

            <div className="project-modal__content">
              <div className="project-modal__content-inner">
                <p className="project-modal__eyebrow">Project details</p>
                <h2 id="project-modal-title" className="project-modal__title">
                  {project.title}
                </h2>
                <p className="project-modal__desc">{project.description}</p>

                {project.technologies.length > 0 && (
                  <div className="project-modal__tags">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="project-modal__tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {(project.liveUrl || project.githubUrl) && (
                  <div className="project-modal__actions">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-modal__btn project-modal__btn--primary"
                      >
                        <FiExternalLink size={15} />
                        Live demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-modal__btn project-modal__btn--ghost"
                      >
                        <FiGithub size={15} />
                        GitHub
                      </a>
                    )}
                  </div>
                )}
              </div>

              <p className="project-modal__credit">
                Designed &amp; Developed by <span>Daniyal Sheikh</span>
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body,
  );
}
