'use client';

import { motion, type Variants } from 'framer-motion';
import Section from '@/components/ui/Section';
import FadeUp from '@/components/ui/FadeUp';
import { staggerContainer, viewport } from '@/lib/animations';
import { useTouchFlip } from '@/lib/useTouchFlip';
import type { Service, ServicesSection as ServicesSectionData } from '@/types';
import {
  HiCloud,
  HiCodeBracket,
  HiCpuChip,
  HiDevicePhoneMobile,
  HiGlobeAlt,
  HiLink,
  HiPaintBrush,
  HiRocketLaunch,
  HiShieldCheck,
  HiSparkles,
  HiUserGroup,
  HiWrenchScrewdriver,
} from 'react-icons/hi2';
import { FiRotateCw, FiZap } from 'react-icons/fi';

interface ServicesSectionProps {
  services: Service[];
  section: ServicesSectionData | null;
}

const ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  ai: HiSparkles,
  ml: HiCpuChip,
  ui: HiPaintBrush,
  design: HiPaintBrush,
  layers: HiPaintBrush,
  graphics: HiPaintBrush,
  branding: HiPaintBrush,
  mobile: HiDevicePhoneMobile,
  smartphone: HiDevicePhoneMobile,
  web: HiGlobeAlt,
  globe: HiGlobeAlt,
  code: HiCodeBracket,
  bug: HiWrenchScrewdriver,
  fix: HiWrenchScrewdriver,
  optimization: HiRocketLaunch,
  backend: HiCodeBracket,
  server: HiCodeBracket,
  database: HiCloud,
  cloud: HiCloud,
  security: HiShieldCheck,
  shield: HiShieldCheck,
  api: HiLink,
  link: HiLink,
  consulting: HiUserGroup,
  users: HiUserGroup,
};

function sortServices(services: Service[]) {
  return [...services].sort((a, b) => {
    const orderA = a.order > 0 ? a.order : Number.MAX_SAFE_INTEGER;
    const orderB = b.order > 0 ? b.order : Number.MAX_SAFE_INTEGER;
    if (orderA !== orderB) return orderA - orderB;
    return a.title.localeCompare(b.title);
  });
}

const ACCENT_COUNT = 4;

const serviceStaggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function ServicesSection({ services, section }: ServicesSectionProps) {
  const { flippedId, animatingId, toggleFlip, handleFlipTransitionEnd } = useTouchFlip();

  if (services.length === 0) return null;

  const sorted = sortServices(services);
  const sectionTag = section?.sectionTag?.trim() || '// SERVICES';
  const mainTitle = section?.mainTitle?.trim() || 'What I Offer';
  const subTitle =
    section?.subTitle?.trim() ||
    'End-to-end support from strategy through delivery and iteration.';

  return (
    <Section id="services" alt className="services-section">
      <div className="services-header">
        <FadeUp>
          <p className="services-tag">{sectionTag}</p>
          <h2 className="services-title">{mainTitle}</h2>
          {subTitle && <p className="services-subtitle">{subTitle}</p>}
        </FadeUp>
      </div>

      <motion.div
        className="services-grid"
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={staggerContainer}
      >
        {sorted.map((service, index) => {
          const Icon = ICONS[service.iconName.toLowerCase()] ?? FiZap;
          const accent = index % ACCENT_COUNT;
          const isFlipped = flippedId === service.id;
          const isAnimating = animatingId === service.id;
          const summary =
            service.description.trim() ||
            'Professional delivery with clean execution and production-ready quality.';

          return (
            <motion.div
              key={service.id}
              variants={serviceStaggerItem}
              className={`service-card-wrap service-card-wrap--accent-${accent}${isFlipped ? ' service-card-wrap--flipped' : ''}${isAnimating ? ' service-card-wrap--animating' : ''}`}
              onClick={() => toggleFlip(service.id)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  toggleFlip(service.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-pressed={isFlipped}
              aria-label={`${service.title} service. Tap to see details.`}
            >
              <div
                className="service-card-flip"
                onTransitionEnd={(event) => handleFlipTransitionEnd(service.id, event)}
              >
                <article className="service-card service-card--front">
                  <div className="service-card__shine" aria-hidden />
                  <div className="service-card__icon-wrap" aria-hidden>
                    <Icon size={20} className="service-card__icon" />
                  </div>
                  <h3 className="service-card__title">{service.title}</h3>
                  <p className="service-card__summary">{summary}</p>
                  <p className="service-card__hint">
                    <FiRotateCw size={12} aria-hidden />
                    <span className="service-card__hint-desktop">Hover for details</span>
                    <span className="service-card__hint-mobile">Tap for details</span>
                  </p>
                </article>

                <article className="service-card service-card--back">
                  <div className="service-card__shine" aria-hidden />
                  <p className="service-card__back-label">Service details</p>
                  <h3 className="service-card__title service-card__title--back">{service.title}</h3>
                  <p className="service-card__desc">{summary}</p>
                </article>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
