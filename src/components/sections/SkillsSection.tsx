'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import Section from '@/components/ui/Section';
import FadeUp from '@/components/ui/FadeUp';
import { staggerContainer, viewport } from '@/lib/animations';
import type { Variants } from 'framer-motion';
import type { Skill, SkillsSection as SkillsSectionData } from '@/types';
import {
  FiCloud,
  FiCode,
  FiCpu,
  FiDatabase,
  FiGlobe,
  FiServer,
  FiSmartphone,
} from 'react-icons/fi';

interface SkillsSectionProps {
  skills: Skill[];
  section: SkillsSectionData | null;
}

interface SkillCategoryGroup {
  category: string;
  categoryIcon: string;
  order: number;
  items: Skill[];
}

const CATEGORY_ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  brain: FiCpu,
  ai: FiCpu,
  ml: FiCpu,
  web: FiGlobe,
  globe: FiGlobe,
  server: FiServer,
  infra: FiServer,
  infrastructure: FiServer,
  cloud: FiCloud,
  database: FiDatabase,
  mobile: FiSmartphone,
  code: FiCode,
};

const ACCENT_COUNT = 4;

const skillCardReveal: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const skillCardInteraction = {
  whileHover: { scale: 1.05, y: -6 },
  whileTap: { scale: 0.98, y: 0 },
  transition: { type: 'spring' as const, stiffness: 380, damping: 24 },
};

function groupSkillsByCategory(skills: Skill[]): SkillCategoryGroup[] {
  const groups = new Map<string, SkillCategoryGroup>();

  for (const skill of skills) {
    const category = skill.category.trim() || 'General';
    const existing = groups.get(category);

    if (!existing) {
      groups.set(category, {
        category,
        categoryIcon: skill.categoryIcon?.trim() || 'code',
        order: skill.order,
        items: [skill],
      });
      continue;
    }

    existing.items.push(skill);
    existing.order = Math.min(existing.order, skill.order);
    if (skill.categoryIcon?.trim()) {
      existing.categoryIcon = skill.categoryIcon.trim();
    }
  }

  return [...groups.values()]
    .map((group) => ({
      ...group,
      items: [...group.items].sort((a, b) => a.order - b.order),
    }))
    .sort((a, b) => a.order - b.order);
}

function AnimatedPercent({ value, isInView, delay }: { value: number; isInView: boolean; delay: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(0, value, {
      duration: 1.1,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
  }, [isInView, value, delay]);

  return <span className="skills-bar__value">{display}%</span>;
}

function SkillBar({
  name,
  proficiency,
  barIndex,
  accent,
}: {
  name: string;
  proficiency: number;
  barIndex: number;
  accent: number;
}) {
  const value = Math.max(0, Math.min(100, proficiency));
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.45, margin: '-40px' });
  const [fillDone, setFillDone] = useState(false);
  const delay = barIndex * 0.12;

  return (
    <div className="skills-bar" ref={ref}>
      <div className="skills-bar__meta">
        <span className="skills-bar__name">{name}</span>
        <AnimatedPercent value={value} isInView={isInView} delay={delay} />
      </div>
      <div className="skills-bar__track" aria-hidden>
        <motion.div
          className={`skills-bar__fill skills-bar__fill--accent-${accent}${fillDone ? ' skills-bar__fill--done' : ''}`}
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: value / 100 } : { scaleX: 0 }}
          transition={{
            duration: 1.15,
            delay,
            ease: [0.22, 1, 0.36, 1],
          }}
          onAnimationComplete={() => {
            if (isInView) setFillDone(true);
          }}
          style={{ transformOrigin: '0% 50%', width: '100%' }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection({ skills, section }: SkillsSectionProps) {
  if (skills.length === 0) return null;

  const groups = groupSkillsByCategory(skills);
  const sectionTag = section?.sectionTag?.trim() || '// SKILLS';
  const mainTitle = section?.mainTitle?.trim() || 'Tech Stack';
  const subTitle =
    section?.subTitle?.trim() || 'The tools and technologies I work with daily.';

  return (
    <Section id="skills" alt className="skills-section">
      <div className="skills-header">
        <FadeUp>
          <p className="skills-tag">{sectionTag}</p>
          <h2 className="skills-title">{mainTitle}</h2>
          {subTitle && <p className="skills-subtitle">{subTitle}</p>}
        </FadeUp>
      </div>

      <motion.div
        className="skills-grid"
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={staggerContainer}
      >
        {groups.map((group, groupIndex) => {
          const Icon = CATEGORY_ICONS[group.categoryIcon.toLowerCase()] ?? FiCode;
          const accent = groupIndex % ACCENT_COUNT;

          return (
            <motion.article
              key={group.category}
              variants={skillCardReveal}
              {...skillCardInteraction}
              className={`skills-category-card skills-category-card--accent-${accent}`}
            >
              <div className="skills-category-card__head">
                <span className="skills-category-card__icon-wrap" aria-hidden>
                  <Icon size={16} className="skills-category-card__icon" />
                </span>
                <h3 className="skills-category-card__title">{group.category}</h3>
              </div>

              <div className="skills-category-card__list">
                {group.items.map((skill, barIndex) => (
                  <SkillBar
                    key={skill.id}
                    name={skill.name}
                    proficiency={skill.proficiency}
                    barIndex={barIndex}
                    accent={accent}
                  />
                ))}
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </Section>
  );
}
