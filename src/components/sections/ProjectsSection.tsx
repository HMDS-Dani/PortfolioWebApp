'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Section from '@/components/ui/Section';
import FadeUp from '@/components/ui/FadeUp';
import ProjectDetailModal from '@/components/projects/ProjectDetailModal';
import { staggerContainer, staggerItem, viewport } from '@/lib/animations';
import type { Project, ProjectsSection } from '@/types';
import {
  FiCloud,
  FiCode,
  FiDatabase,
  FiEye,
  FiFolder,
  FiMessageSquare,
  FiZap,
} from 'react-icons/fi';

interface ProjectsSectionProps {
  projects: Project[];
  section: ProjectsSection | null;
}

const ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  message: FiMessageSquare,
  chat: FiMessageSquare,
  eye: FiEye,
  vision: FiEye,
  code: FiCode,
  folder: FiFolder,
  cloud: FiCloud,
  database: FiDatabase,
};

const HOVER_ACCENTS = 6;

export default function ProjectsSection({ projects, section }: ProjectsSectionProps) {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  if (projects.length === 0) return null;

  const sorted = [...projects].sort((a, b) => {
    if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
    return a.order - b.order;
  });

  const sectionTag = section?.sectionTag?.trim() || '// PROJECTS';
  const mainTitle = section?.mainTitle?.trim() || "What I've Built";
  const subTitle =
    section?.subTitle?.trim() || 'A selection of products and tools I have shipped.';

  return (
    <>
      <Section id="projects" alt className="projects-section">
        <div className="projects-header">
          <FadeUp>
            <p className="projects-tag">{sectionTag}</p>
            <h2 className="projects-title">{mainTitle}</h2>
            {subTitle && <p className="projects-subtitle">{subTitle}</p>}
          </FadeUp>
        </div>

        <motion.div
          className="projects-grid"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
        >
          {sorted.map((project, index) => {
            const Icon = ICONS[project.iconName.toLowerCase()] ?? FiZap;
            const accent = index % HOVER_ACCENTS;

            return (
              <motion.article
                key={project.id}
                variants={staggerItem}
                className={`project-card project-card--accent-${accent}`}
              >
                {project.isFeatured && (
                  <span className="project-card__badge">Featured</span>
                )}

                <div className="project-card__body">
                  <div className="project-card__head">
                    <span className="project-card__icon-wrap" aria-hidden>
                      <Icon size={16} className="project-card__icon" />
                    </span>
                    <h3 className="project-card__title">{project.title}</h3>
                  </div>

                  <p className="project-card__desc">{project.description}</p>

                  {project.technologies.length > 0 && (
                    <div className="project-card__tags">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="project-card__tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="project-card__hover">
                  <button
                    type="button"
                    className="project-card__view-btn"
                    aria-label={`View ${project.title} details`}
                    onClick={() => setActiveProject(project)}
                  >
                    <FiEye size={22} strokeWidth={1.75} />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </Section>

      <ProjectDetailModal project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
}
