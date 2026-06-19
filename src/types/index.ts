export interface AboutStat {
  value: string;
  label: string;
}

export interface About {
  sectionTag: string;
  mainTitle: string;
  subTitle: string;
  mediaType: 'image' | 'video';
  imageUrl: string;
  videoUrl: string;
  paragraphs: string[];
  stats: AboutStat[];
}

export interface Profile {
  name: string;
  title: string;
  bio: string;
  profileImageUrl: string;
  logoUrl: string;
  email: string;
  location: string;
  resumeUrl: string;
}

export interface SkillsSection {
  sectionTag: string;
  mainTitle: string;
  subTitle: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency: number;
  iconUrl: string;
  categoryIcon: string;
  order: number;
}

export interface ProjectsSection {
  sectionTag: string;
  mainTitle: string;
  subTitle: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  /** @deprecated Use imageUrls — kept for legacy Firestore docs */
  imageUrl: string;
  imageUrls: string[];
  iconName: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  isFeatured: boolean;
  order: number;
  createdAt: string;
}

export interface ExperienceSection {
  sectionTag: string;
  mainTitle: string;
  subTitle: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  description: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  technologies: string[];
  order: number;
}

export interface ServicesSection {
  sectionTag: string;
  mainTitle: string;
  subTitle: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  order: number;
}

export interface BlogSection {
  sectionTag: string;
  mainTitle: string;
  subTitle: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readTimeMinutes: number;
  url: string;
  order: number;
  isPublished: boolean;
}

export interface ContactSection {
  sectionTag: string;
  mainTitle: string;
  subTitle: string;
}

export interface Contact {
  email: string;
  whatsapp: string;
  website: string;
  instagram: string;
  github: string;
  linkedin: string;
  facebook: string;
  twitter: string;
  youtube: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  iconName: string;
  order: number;
}
