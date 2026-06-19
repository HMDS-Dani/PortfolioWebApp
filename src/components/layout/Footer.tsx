import Container from '@/components/ui/Container';
import { buildContactLinks } from '@/lib/contact';
import { getDisplayName } from '@/lib/utils';
import type { Contact, Profile } from '@/types';
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaWhatsapp, FaXTwitter, FaYoutube } from 'react-icons/fa6';
import { FiGlobe, FiMail } from 'react-icons/fi';

interface FooterProps {
  profile: Profile | null;
  contact: Contact | null;
}

const FOOTER_ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  email: FiMail,
  whatsapp: FaWhatsapp,
  website: FiGlobe,
  instagram: FaInstagram,
  github: FaGithub,
  linkedin: FaLinkedin,
  facebook: FaFacebook,
  twitter: FaXTwitter,
  youtube: FaYoutube,
};

export default function Footer({ profile, contact }: FooterProps) {
  const name = getDisplayName(profile);
  const { email, socials } = buildContactLinks(contact);
  const footerLinks = [
    ...(email ? [{ id: 'email', href: email.href, label: 'Email' }] : []),
    ...socials,
  ];

  return (
    <>
      <footer className="footer">
        <Container>
          <div className="footer__inner">
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: 14, fontWeight: 500, color: 'var(--color-text)' }}>
                {name || 'Portfolio'}
              </p>
              <p style={{ marginTop: 4, fontSize: 12, color: 'var(--color-text-muted)' }} suppressHydrationWarning>
                © {new Date().getFullYear()} · All rights reserved
              </p>
            </div>

            <nav className="footer__nav">
              {[
                { label: 'About', href: '#about' },
                { label: 'Projects', href: '#projects' },
                { label: 'Contact', href: '#contact' },
              ].map((item) => (
                <a key={item.href} href={item.href}>{item.label}</a>
              ))}
            </nav>

            {footerLinks.length > 0 && (
              <div className="footer__social">
                {footerLinks.map((link) => {
                  const Icon = FOOTER_ICONS[link.id] ?? FiGlobe;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      target={link.id === 'email' ? undefined : '_blank'}
                      rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                      aria-label={link.label}
                      className="social-icon-btn"
                    >
                      <Icon size={14} />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </Container>
      </footer>
      <div className="footer-credit">
        <p>designed nd developed by daniyal sheikh</p>
      </div>
    </>
  );
}
