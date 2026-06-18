'use client';

import { motion } from 'framer-motion';
import Container from '@/components/ui/Container';
import { staggerContainer, staggerItem } from '@/lib/animations';
import { useMounted } from '@/lib/useMounted';
import {
  getBio,
  getDisplayName,
  getHeadline,
} from '@/lib/utils';
import type { Profile, Skill } from '@/types';
import PortfolioImage from '@/components/ui/PortfolioImage';
import { FiArrowRight } from 'react-icons/fi';

interface HeroSectionProps {
  profile: Profile | null;
  skills: Skill[];
}

export default function HeroSection({ profile, skills }: HeroSectionProps) {
  void skills;
  const name = getDisplayName(profile);
  const headline = getHeadline(profile);
  const bio = getBio(profile);
  const mounted = useMounted();

  return (
    <section id="hero" className="hero" suppressHydrationWarning>
      <Container className="hero__inner">
        {profile?.profileImageUrl ? (
          <div className="hero__profile-bg" aria-hidden="true">
            <PortfolioImage
              src={profile.profileImageUrl}
              alt=""
              fill
              className="hero__profile-bg-img"
              style={{ objectFit: 'cover' }}
              priority
              sizes="(max-width: 1024px) 90vw, 700px"
            />
          </div>
        ) : null}

        <div className="hero__veil" aria-hidden="true" />

        <motion.div
          className="hero__center"
          initial={mounted ? 'hidden' : false}
          animate={mounted ? 'visible' : false}
          variants={staggerContainer}
        >
          <motion.p variants={staggerItem} className="hero__kicker">
            Hello, I&apos;m
          </motion.p>

          <motion.h1 variants={staggerItem} className="hero__title">
            <span className="hero__title-shine">{name || 'Portfolio Owner'}</span>
          </motion.h1>

          {headline ? (
            <motion.p variants={staggerItem} className="hero__title-role">
              {headline}
            </motion.p>
          ) : null}

          {bio ? (
            <motion.p variants={staggerItem} className="hero__desc">
              {bio}
            </motion.p>
          ) : null}

          <motion.div variants={staggerItem} className="hero__cta-row">
            <a href="#projects" className="hero-btn-dark">
              View projects
              <FiArrowRight size={15} aria-hidden />
            </a>
            <a href="#contact" className="hero-btn-light">
              Let&apos;s talk
            </a>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
