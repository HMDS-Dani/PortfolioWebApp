'use client';

import { motion } from 'framer-motion';
import Section from '@/components/ui/Section';
import FadeUp from '@/components/ui/FadeUp';
import { ABOUT_SECTION_VIDEO } from '@/lib/constants/about';
import { staggerContainer, staggerItem, viewport } from '@/lib/animations';
import type { About } from '@/types';

interface AboutSectionProps {
  about: About | null;
}

export default function AboutSection({ about }: AboutSectionProps) {
  if (!about) return null;

  const hasContent =
    about.mainTitle ||
    about.subTitle ||
    about.paragraphs.length > 0 ||
    about.stats.length > 0;

  if (!hasContent) return null;

  const sectionTag = about.sectionTag?.trim() || '// ABOUT';

  return (
    <Section id="about" alt className="about-section">
      <div className="about-header">
        <FadeUp>
          <p className="about-tag">{sectionTag}</p>
          {about.mainTitle && <h2 className="about-title">{about.mainTitle}</h2>}
          {about.subTitle && <p className="about-subtitle">{about.subTitle}</p>}
        </FadeUp>
      </div>

      <div className="about-grid">
        <FadeUp delay={0.06} className="about-image-block">
          <div className="about-image-wrap about-video-wrap">
            <video
              className="about-video"
              src={ABOUT_SECTION_VIDEO}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          </div>
        </FadeUp>

        {(about.paragraphs.length > 0 || about.stats.length > 0) && (
          <div className="about-content-stack">
            {about.paragraphs.length > 0 && (
              <FadeUp delay={0.1} className="about-paragraphs-block">
                <div className="about-paragraphs">
                  {about.paragraphs.map((paragraph, index) => (
                    <p key={`${index}-${paragraph.slice(0, 24)}`} className="about-paragraph">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </FadeUp>
            )}

            {about.stats.length > 0 && (
              <motion.div
                className="about-stats"
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
                variants={staggerContainer}
              >
                {about.stats.map((stat) => (
                  <motion.div
                    key={`${stat.value}-${stat.label}`}
                    variants={staggerItem}
                    className="about-stat-card"
                  >
                    <p className="about-stat-value">{stat.value}</p>
                    <p className="about-stat-label">{stat.label}</p>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        )}
      </div>
    </Section>
  );
}
