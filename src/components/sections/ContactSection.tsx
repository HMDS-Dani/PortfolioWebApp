'use client';

import { motion } from 'framer-motion';
import Section from '@/components/ui/Section';
import FadeUp from '@/components/ui/FadeUp';
import { fadeUp, viewport } from '@/lib/animations';
import { buildContactLinks, hasContactContent } from '@/lib/contact';
import type { Contact, ContactSection as ContactSectionData } from '@/types';
import {
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from 'react-icons/fa6';
import { FiArrowUpRight, FiGlobe, FiMail } from 'react-icons/fi';
import type { IconType } from 'react-icons';

interface ContactSectionProps {
  contact: Contact | null;
  section: ContactSectionData | null;
}

const SOCIAL_ICONS: Record<string, IconType> = {
  whatsapp: FaWhatsapp,
  website: FiGlobe,
  instagram: FaInstagram,
  github: FaGithub,
  linkedin: FaLinkedin,
  facebook: FaFacebook,
  twitter: FaXTwitter,
  youtube: FaYoutube,
};

export default function ContactSection({ contact, section }: ContactSectionProps) {
  const sectionTag = section?.sectionTag?.trim() || '// CONTACT';
  const mainTitle = section?.mainTitle?.trim() || "Let's Build Something";
  const subTitle = section?.subTitle?.trim() || '';
  const defaultSubTitle =
    "Have a project in mind? I'm always open to discussing new opportunities.";

  const { email, socials } = buildContactLinks(contact);
  const hasContent = hasContactContent(contact);

  return (
    <Section id="contact" alt className="contact-section">
      <div className="contact-header">
        <FadeUp>
          <p className="contact-tag">{sectionTag}</p>
          <h2 className="contact-title">{mainTitle}</h2>
          <p className="contact-subtitle">{subTitle || defaultSubTitle}</p>
        </FadeUp>
      </div>

      <motion.div
        className="contact-card"
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        {hasContent ? (
          <>
            {email && (
              <a href={email.href} className="contact-email" aria-label={`Email ${email.display}`}>
                <span className="contact-email__icon" aria-hidden>
                  <FiMail size={16} />
                </span>
                <span className="contact-email__text">{email.display}</span>
                <FiArrowUpRight size={14} className="contact-email__arrow" aria-hidden />
              </a>
            )}

            {socials.length > 0 && (
              <div className={`contact-socials${email ? ' contact-socials--with-email' : ''}`}>
                {socials.map((item) => {
                  const Icon = SOCIAL_ICONS[item.id] ?? FiGlobe;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`contact-social-btn contact-social-btn--${item.id}`}
                      aria-label={item.label}
                      title={item.label}
                    >
                      <Icon size={14} aria-hidden />
                    </a>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          <p className="contact-empty">Add your contact details in the admin app.</p>
        )}
      </motion.div>
    </Section>
  );
}
