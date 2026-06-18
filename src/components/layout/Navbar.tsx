'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Container from '@/components/ui/Container';
import { getDisplayName } from '@/lib/utils';
import type { Profile } from '@/types';
import { FiX } from 'react-icons/fi';

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Services', href: '#services' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  profile: Profile | null;
}

export default function Navbar({ profile }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const brand = getDisplayName(profile) || 'Portfolio';
  const logoSrc = profile?.logoUrl?.trim() || '';
  const parts = brand.split(' ').filter(Boolean);
  const monogram =
    parts.length >= 2
      ? `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase()
      : (parts[0]?.slice(0, 2) ?? 'PO').toUpperCase();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const ids = ['about', 'projects', 'skills', 'experience', 'services', 'blog', 'contact'];
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) current = id;
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header className={`nav-header ${scrolled ? 'nav-header--scrolled' : ''}`}>
        <Container style={{ height: '100%' }}>
          <div className="nav-inner">
            <a href="#hero" className="nav-logo">
              <span className="nav-logo-mark" aria-hidden>
                {logoSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={logoSrc} alt="" className="nav-logo-image" />
                ) : (
                  monogram
                )}
              </span>
            </a>

            <nav className="nav-links">
              {LINKS.map((link) => {
                const id = link.href.slice(1);
                const isActive = active === id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                  >
                    {isActive && <span className="nav-link-pill" />}
                    <span style={{ position: 'relative' }}>{link.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="nav-actions">
              <button
                type="button"
                className="nav-menu-btn"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                aria-expanded={open}
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="nav-mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            onClick={closeMenu}
          >
            <motion.div
              className="nav-mobile-drawer__panel"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="nav-mobile-drawer__header">
                <a href="#hero" className="nav-mobile-drawer__brand" onClick={closeMenu}>
                  <span className="nav-mobile-drawer__brand-mark" aria-hidden>
                    {logoSrc ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={logoSrc} alt="" className="nav-mobile-drawer__brand-logo" />
                    ) : (
                      monogram
                    )}
                  </span>
                </a>
                <button
                  type="button"
                  className="nav-mobile-drawer__close"
                  onClick={closeMenu}
                  aria-label="Close menu"
                >
                  <FiX size={22} />
                </button>
              </div>

              <nav className="nav-mobile-drawer__links" aria-label="Mobile">
                {LINKS.map((link) => {
                  const id = link.href.slice(1);
                  const isActive = active === id;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      className={`nav-mobile-drawer__link${isActive ? ' nav-mobile-drawer__link--active' : ''}`}
                      onClick={closeMenu}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
