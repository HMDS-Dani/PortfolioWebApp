import type { Experience, Profile, SocialLink } from '@/types';

export function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function findSocialLink(
  links: SocialLink[],
  ...keywords: string[]
): SocialLink | undefined {
  const lower = keywords.map((k) => k.toLowerCase());
  return links.find((link) => {
    const platform = link.platform.toLowerCase();
    const icon = link.iconName.toLowerCase();
    return lower.some((k) => platform.includes(k) || icon.includes(k));
  });
}

export function getWhatsAppUrl(links: SocialLink[]): string | null {
  const wa = findSocialLink(links, 'whatsapp', 'wa');
  return wa?.url ?? null;
}

export function getLinkedInUrl(links: SocialLink[]): string | null {
  const li = findSocialLink(links, 'linkedin');
  return li?.url ?? null;
}

export function getGitHubUrl(links: SocialLink[]): string | null {
  const gh = findSocialLink(links, 'github');
  return gh?.url ?? null;
}

export function parseYear(dateStr: string): number | null {
  if (!dateStr) return null;
  const yearMatch = dateStr.match(/\d{4}/);
  return yearMatch ? parseInt(yearMatch[0], 10) : null;
}

export function getExperienceYears(experiences: Experience[]): number {
  if (experiences.length === 0) return 0;

  const years = experiences
    .map((exp) => parseYear(exp.startDate))
    .filter((y): y is number => y !== null);

  if (years.length === 0) return experiences.length;

  const earliest = Math.min(...years);
  const currentYear = new Date().getFullYear();
  return Math.max(1, currentYear - earliest);
}

export function getUniqueTechnologyCount(
  skills: { name: string }[],
  projects: { technologies: string[] }[]
): number {
  const techSet = new Set<string>();
  skills.forEach((s) => s.name && techSet.add(s.name));
  projects.forEach((p) => p.technologies.forEach((t) => t && techSet.add(t)));
  return techSet.size;
}

export function getDisplayName(profile: Profile | null): string {
  if (profile?.name?.trim()) return profile.name.trim();
  return '';
}

export function isPlaceholder(text: string | undefined | null): boolean {
  if (!text?.trim()) return true;
  const t = text.trim().toLowerCase();
  return t === 'abc' || t === 'test' || t === 'xyz' || t === 'na';
}

export function isDataUri(value: string | undefined | null): boolean {
  return !!value?.startsWith('data:');
}

export function isValidResume(value: string | undefined | null): boolean {
  if (!value?.trim() || isPlaceholder(value)) return false;
  return isDataUri(value) || value.startsWith('http');
}

export function getResumeLinkProps(resumeUrl: string) {
  if (isDataUri(resumeUrl)) {
    return { href: resumeUrl, download: 'resume.pdf' as const };
  }
  return { href: resumeUrl, target: '_blank' as const, rel: 'noopener noreferrer' as const };
}

export function getHeadline(profile: Profile | null, fallback = ''): string {
  if (profile?.title?.trim()) return profile.title.trim();
  return fallback;
}

export function getBio(profile: Profile | null, fallback = ''): string {
  if (profile?.bio?.trim()) return profile.bio.trim();
  return fallback;
}
