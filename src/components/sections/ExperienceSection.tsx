'use client';

import { motion, type Variants } from 'framer-motion';
import Section from '@/components/ui/Section';
import FadeUp from '@/components/ui/FadeUp';
import { staggerContainer, viewport } from '@/lib/animations';
import { useTouchFlip } from '@/lib/useTouchFlip';
import type { Experience, ExperienceSection as ExperienceSectionData } from '@/types';
import { FiBriefcase, FiRotateCw } from 'react-icons/fi';

interface ExperienceSectionProps {
  experiences: Experience[];
  section: ExperienceSectionData | null;
}

const ACCENT_COUNT = 4;

const experienceStaggerItem: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

function formatDateRange(exp: Experience) {
  const end = exp.isCurrent ? 'Present' : exp.endDate || 'Present';
  if (!exp.startDate) return end;
  return `${exp.startDate} — ${end}`;
}

function previewDescription(text: string, maxLength = 130) {
  const trimmed = text.trim();
  if (!trimmed) return '';
  if (trimmed.length <= maxLength) return trimmed;
  const cut = trimmed.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(' ');
  const snippet = (lastSpace > 60 ? cut.slice(0, lastSpace) : cut).trimEnd();
  return `${snippet}…`;
}

export default function ExperienceSection({ experiences, section }: ExperienceSectionProps) {
  const { flippedId, animatingId, toggleFlip, handleFlipTransitionEnd } = useTouchFlip();

  if (experiences.length === 0) return null;

  const sorted = [...experiences].sort((a, b) => a.order - b.order);
  const sectionTag = section?.sectionTag?.trim() || '// EXPERIENCE';
  const mainTitle = section?.mainTitle?.trim() || "Where I've Worked";
  const subTitle =
    section?.subTitle?.trim() ||
    'From open-source contributions to scaling products at top companies.';

  return (
    <Section id="experience" alt className="experience-section">
      <div className="experience-header">
        <FadeUp>
          <p className="experience-tag">{sectionTag}</p>
          <h2 className="experience-title">{mainTitle}</h2>
          {subTitle && <p className="experience-subtitle">{subTitle}</p>}
        </FadeUp>
      </div>

      <div className="exp-timeline">
        <div className="exp-timeline__line" aria-hidden />

        <motion.ol
          className="exp-timeline__list"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
        >
          {sorted.map((exp, index) => {
            const side = index % 2 === 0 ? 'left' : 'right';
            const accent = index % ACCENT_COUNT;
            const isFlipped = flippedId === exp.id;
            const isAnimating = animatingId === exp.id;
            const descPreview = previewDescription(exp.description);

            return (
              <motion.li
                key={exp.id}
                variants={experienceStaggerItem}
                className={`exp-timeline__item exp-timeline__item--${side} exp-timeline__item--accent-${accent}`}
              >
                <span className="exp-timeline__dot" aria-hidden />

                <div
                  className={`exp-timeline__card-wrap exp-timeline__card-wrap--accent-${accent}${isFlipped ? ' exp-timeline__card-wrap--flipped' : ''}${isAnimating ? ' exp-timeline__card-wrap--animating' : ''}`}
                  onClick={() => toggleFlip(exp.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      toggleFlip(exp.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isFlipped}
                  aria-label={`${exp.company} — ${exp.role}. Tap to flip for details.`}
                >
                  <div
                    className="exp-timeline__card-flip"
                    onTransitionEnd={(event) => handleFlipTransitionEnd(exp.id, event)}
                  >
                    <article className="exp-timeline__card exp-timeline__card--front">
                      <div className="exp-timeline__card-shine" aria-hidden />

                      <div className="exp-timeline__date-row">
                        <FiBriefcase size={14} className="exp-timeline__date-icon" aria-hidden />
                        <span>{formatDateRange(exp)}</span>
                        {exp.isCurrent && <span className="exp-timeline__current">Current</span>}
                      </div>

                      <h3 className="exp-timeline__company">{exp.company}</h3>
                      <p className="exp-timeline__role">{exp.role}</p>

                      {descPreview ? (
                        <p className="exp-timeline__desc exp-timeline__desc--preview">{descPreview}</p>
                      ) : null}

                      {exp.technologies.length > 0 && (
                        <div className="exp-timeline__tags">
                          {exp.technologies.slice(0, 4).map((tech) => (
                            <span key={tech} className="exp-timeline__tag">
                              {tech}
                            </span>
                          ))}
                          {exp.technologies.length > 4 && (
                            <span className="exp-timeline__tag exp-timeline__tag--more">
                              +{exp.technologies.length - 4}
                            </span>
                          )}
                        </div>
                      )}

                      <p className="exp-timeline__flip-hint">
                        <FiRotateCw size={12} aria-hidden />
                        <span className="exp-timeline__flip-hint-desktop">Hover to flip</span>
                        <span className="exp-timeline__flip-hint-mobile">Tap to flip</span>
                      </p>
                    </article>

                    <article className="exp-timeline__card exp-timeline__card--back">
                      <div className="exp-timeline__card-shine" aria-hidden />

                      <p className="exp-timeline__back-label">Role details</p>
                      <h3 className="exp-timeline__company exp-timeline__company--back">{exp.company}</h3>
                      <p className="exp-timeline__role exp-timeline__role--back">{exp.role}</p>

                      {exp.description ? (
                        <p className="exp-timeline__desc">{exp.description}</p>
                      ) : (
                        <p className="exp-timeline__desc exp-timeline__desc--empty">
                          Building products with focus on quality, performance, and clean delivery.
                        </p>
                      )}

                      {exp.technologies.length > 0 && (
                        <div className="exp-timeline__tags exp-timeline__tags--back">
                          {exp.technologies.map((tech) => (
                            <span key={tech} className="exp-timeline__tag">
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </article>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </motion.ol>
      </div>
    </Section>
  );
}
