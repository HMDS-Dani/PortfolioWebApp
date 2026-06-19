import type { Contact } from '@/types';

function trim(value: string | undefined | null) {
  return value?.trim() ?? '';
}

export function normalizeWhatsAppUrl(value: string): string | null {
  const raw = trim(value);
  if (!raw) return null;
  if (/^https?:\/\//i.test(raw)) return raw;
  const digits = raw.replace(/[^\d]/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}`;
}

export function normalizeEmail(value: string): string | null {
  const raw = trim(value);
  if (!raw || !raw.includes('@')) return null;
  return raw;
}

export function normalizeEmailHref(value: string): string | null {
  const email = normalizeEmail(value);
  return email ? `mailto:${email}` : null;
}

export function normalizeWebsiteUrl(value: string): string | null {
  const raw = trim(value);
  if (!raw) return null;
  if (/^https?:\/\//i.test(raw)) return raw;
  return `https://${raw.replace(/^\/+/, '')}`;
}

export function normalizeInstagramUrl(value: string): string | null {
  const raw = trim(value);
  if (!raw) return null;
  if (/^https?:\/\//i.test(raw)) return raw;
  const username = raw
    .replace(/^@/, '')
    .replace(/^(https?:\/\/)?(www\.)?instagram\.com\//i, '')
    .split(/[/?#]/)[0];
  if (!username) return null;
  return `https://instagram.com/${username}`;
}

export function normalizeFacebookUrl(value: string): string | null {
  const raw = trim(value);
  if (!raw) return null;
  if (/^https?:\/\//i.test(raw)) return raw;
  const username = raw
    .replace(/^@/, '')
    .replace(/^(https?:\/\/)?(www\.)?(facebook|fb)\.com\//i, '')
    .split(/[/?#]/)[0];
  if (!username) return null;
  return `https://facebook.com/${username}`;
}

export function normalizeGitHubUrl(value: string): string | null {
  const raw = trim(value);
  if (!raw) return null;
  if (/^https?:\/\//i.test(raw)) return raw;
  const username = raw
    .replace(/^@/, '')
    .replace(/^(https?:\/\/)?(www\.)?github\.com\//i, '')
    .split(/[/?#]/)[0];
  if (!username) return null;
  return `https://github.com/${username}`;
}

export function normalizeLinkedInUrl(value: string): string | null {
  const raw = trim(value);
  if (!raw) return null;
  if (/^https?:\/\//i.test(raw)) return raw;
  const slug = raw
    .replace(/^@/, '')
    .replace(/^(https?:\/\/)?(www\.)?linkedin\.com\//i, '')
    .split(/[/?#]/)[0];
  if (!slug) return null;
  if (/^(in|company|school|showcase)\//i.test(slug)) {
    return `https://linkedin.com/${slug}`;
  }
  return `https://linkedin.com/in/${slug}`;
}

export function normalizeTwitterUrl(value: string): string | null {
  const raw = trim(value);
  if (!raw) return null;
  if (/^https?:\/\//i.test(raw)) return raw;
  const username = raw
    .replace(/^@/, '')
    .replace(/^(https?:\/\/)?(www\.)?(twitter|x)\.com\//i, '')
    .split(/[/?#]/)[0];
  if (!username) return null;
  return `https://x.com/${username}`;
}

export function normalizeYouTubeUrl(value: string): string | null {
  const raw = trim(value);
  if (!raw) return null;
  if (/^https?:\/\//i.test(raw)) return raw;
  const cleaned = raw
    .replace(/^@/, '')
    .replace(/^(https?:\/\/)?(www\.)?youtube\.com\//i, '')
    .replace(/^(https?:\/\/)?youtu\.be\//i, '')
    .split(/[/?#]/)[0];
  if (!cleaned) return null;
  if (/^UC[\w-]{10,}$/i.test(cleaned)) {
    return `https://youtube.com/channel/${cleaned}`;
  }
  return `https://youtube.com/@${cleaned}`;
}

export interface ContactLinkItem {
  id: string;
  label: string;
  href: string;
  display?: string;
  external?: boolean;
}

export function buildContactLinks(contact: Contact | null): {
  email: ContactLinkItem | null;
  socials: ContactLinkItem[];
} {
  if (!contact) return { email: null, socials: [] };

  const emailValue = normalizeEmail(contact.email);
  const email =
    emailValue != null
      ? {
          id: 'email',
          label: 'Email',
          href: `mailto:${emailValue}`,
          display: emailValue,
        }
      : null;

  const socials: ContactLinkItem[] = [];

  const whatsapp = normalizeWhatsAppUrl(contact.whatsapp);
  if (whatsapp) {
    socials.push({ id: 'whatsapp', label: 'WhatsApp', href: whatsapp, external: true });
  }

  const website = normalizeWebsiteUrl(contact.website);
  if (website) {
    socials.push({ id: 'website', label: 'Website', href: website, external: true });
  }

  const instagram = normalizeInstagramUrl(contact.instagram);
  if (instagram) {
    socials.push({ id: 'instagram', label: 'Instagram', href: instagram, external: true });
  }

  const github = normalizeGitHubUrl(contact.github);
  if (github) {
    socials.push({ id: 'github', label: 'GitHub', href: github, external: true });
  }

  const linkedin = normalizeLinkedInUrl(contact.linkedin);
  if (linkedin) {
    socials.push({ id: 'linkedin', label: 'LinkedIn', href: linkedin, external: true });
  }

  const facebook = normalizeFacebookUrl(contact.facebook);
  if (facebook) {
    socials.push({ id: 'facebook', label: 'Facebook', href: facebook, external: true });
  }

  const twitter = normalizeTwitterUrl(contact.twitter);
  if (twitter) {
    socials.push({ id: 'twitter', label: 'Twitter', href: twitter, external: true });
  }

  const youtube = normalizeYouTubeUrl(contact.youtube);
  if (youtube) {
    socials.push({ id: 'youtube', label: 'YouTube', href: youtube, external: true });
  }

  return { email, socials };
}

export function hasContactContent(contact: Contact | null): boolean {
  const { email, socials } = buildContactLinks(contact);
  return email != null || socials.length > 0;
}
