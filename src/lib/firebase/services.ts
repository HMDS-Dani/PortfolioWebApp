import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
} from 'firebase/firestore';
import { unstable_noStore as noStore } from 'next/cache';
import { db } from './config';
import type { About, BlogPost, BlogSection, Contact, ContactSection, Experience, ExperienceSection, Profile, Project, ProjectsSection, SkillsSection, ServicesSection, Service, Skill, SocialLink } from '@/types';

const COLLECTIONS = {
  profile: 'profile',
  about: 'about',
  projectsSection: 'projects_section',
  skillsSection: 'skills_section',
  skills: 'skills',
  projects: 'projects',
  experienceSection: 'experience_section',
  experience: 'experience',
  servicesSection: 'services_section',
  services: 'services',
  blogSection: 'blog_section',
  blogs: 'blogs',
  contactSection: 'contact_section',
  contact: 'contact',
  socialLinks: 'social_links',
} as const;

const FIRESTORE_TIMEOUT_MS = 7000;

function isUnavailableFirestoreError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false;
  const maybeCode = (error as { code?: unknown }).code;
  if (typeof maybeCode === 'string' && maybeCode.includes('unavailable')) return true;

  const maybeMessage = (error as { message?: unknown }).message;
  return typeof maybeMessage === 'string' && maybeMessage.toLowerCase().includes('unavailable');
}

function logFetchWarning(scope: string, error: unknown) {
  // Avoid noisy red console overlays in dev for temporary network outages.
  if (isUnavailableFirestoreError(error)) {
    console.warn(`Firestore unavailable while fetching ${scope}. Serving fallback data.`);
    return;
  }

  console.warn(`Error fetching ${scope}:`, error);
}

async function withTimeout<T>(promise: Promise<T>, timeoutMs = FIRESTORE_TIMEOUT_MS): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<T>((_, reject) => {
        timer = setTimeout(() => reject(new Error('Firestore request timeout')), timeoutMs);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function getProfile(): Promise<Profile | null> {
  try {
    const docRef = doc(db, COLLECTIONS.profile, 'main');
    const snap = await withTimeout(getDoc(docRef));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      name: data.name ?? '',
      title: data.title ?? '',
      bio: data.bio ?? '',
      profileImageUrl: data.profileImageUrl ?? '',
      logoUrl: data.logoUrl ?? '',
      email: data.email ?? '',
      location: data.location ?? '',
      resumeUrl: data.resumeUrl ?? '',
    };
  } catch (error) {
    logFetchWarning('profile', error);
    return null;
  }
}

export async function getAbout(): Promise<About | null> {
  try {
    const docRef = doc(db, COLLECTIONS.about, 'main');
    const snap = await withTimeout(getDoc(docRef));
    if (!snap.exists()) return null;
    const data = snap.data();
    const rawParagraphs = data.paragraphs;
    const rawStats = data.stats;

    return {
      sectionTag: data.sectionTag ?? '// ABOUT',
      mainTitle: data.mainTitle ?? '',
      subTitle: data.subTitle ?? '',
      mediaType: data.mediaType === 'video' ? 'video' : 'image',
      imageUrl: data.imageUrl ?? '',
      videoUrl: data.videoUrl ?? '',
      paragraphs: Array.isArray(rawParagraphs)
        ? rawParagraphs.map((item) => String(item)).filter(Boolean)
        : [],
      stats: Array.isArray(rawStats)
        ? rawStats
            .filter((item) => item && typeof item === 'object')
            .map((item) => ({
              value: String((item as { value?: unknown }).value ?? ''),
              label: String((item as { label?: unknown }).label ?? ''),
            }))
            .filter((stat) => stat.value || stat.label)
        : [],
    };
  } catch (error) {
    logFetchWarning('about', error);
    return null;
  }
}

export async function getSkills(): Promise<Skill[]> {
  try {
    const q = query(collection(db, COLLECTIONS.skills), orderBy('order'));
    const snapshot = await withTimeout(getDocs(q));
    return snapshot.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        name: data.name ?? '',
        category: data.category ?? '',
        proficiency: Number(data.proficiency ?? 0),
        iconUrl: data.iconUrl ?? '',
        categoryIcon: data.categoryIcon ?? '',
        order: Number(data.order ?? 0),
      };
    });
  } catch (error) {
    logFetchWarning('skills', error);
    return [];
  }
}

export async function getSkillsSection(): Promise<SkillsSection | null> {
  try {
    const docRef = doc(db, COLLECTIONS.skillsSection, 'main');
    const snap = await withTimeout(getDoc(docRef));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      sectionTag: data.sectionTag ?? '// SKILLS',
      mainTitle: data.mainTitle ?? '',
      subTitle: data.subTitle ?? '',
    };
  } catch (error) {
    logFetchWarning('skills section', error);
    return null;
  }
}

export async function getProjectsSection(): Promise<ProjectsSection | null> {
  try {
    const docRef = doc(db, COLLECTIONS.projectsSection, 'main');
    const snap = await withTimeout(getDoc(docRef));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      sectionTag: data.sectionTag ?? '// PROJECTS',
      mainTitle: data.mainTitle ?? '',
      subTitle: data.subTitle ?? '',
    };
  } catch (error) {
    logFetchWarning('projects section', error);
    return null;
  }
}

export async function getProjects(): Promise<Project[]> {
  try {
    const q = query(collection(db, COLLECTIONS.projects), orderBy('order'));
    const snapshot = await withTimeout(getDocs(q));
    return snapshot.docs.map((d) => {
      const data = d.data();
      const imageUrls = Array.isArray(data.imageUrls)
        ? data.imageUrls.map((url: unknown) => String(url ?? '').trim()).filter(Boolean)
        : [];
      const legacyImage = String(data.imageUrl ?? '').trim();
      const mergedImages = imageUrls.length > 0 ? imageUrls : legacyImage ? [legacyImage] : [];

      return {
        id: d.id,
        title: data.title ?? '',
        description: data.description ?? '',
        imageUrl: mergedImages[0] ?? '',
        imageUrls: mergedImages,
        iconName: data.iconName ?? '',
        technologies: Array.isArray(data.technologies) ? data.technologies : [],
        githubUrl: data.githubUrl ?? '',
        liveUrl: data.liveUrl ?? '',
        isFeatured: Boolean(data.isFeatured),
        order: Number(data.order ?? 0),
        createdAt: data.createdAt?.toDate?.()?.toISOString?.() ?? new Date().toISOString(),
      };
    });
  } catch (error) {
    logFetchWarning('projects', error);
    return [];
  }
}

export async function getExperienceSection(): Promise<ExperienceSection | null> {
  try {
    const docRef = doc(db, COLLECTIONS.experienceSection, 'main');
    const snap = await withTimeout(getDoc(docRef));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      sectionTag: data.sectionTag ?? '// EXPERIENCE',
      mainTitle: data.mainTitle ?? '',
      subTitle: data.subTitle ?? '',
    };
  } catch (error) {
    logFetchWarning('experience section', error);
    return null;
  }
}

export async function getExperiences(): Promise<Experience[]> {
  try {
    const q = query(collection(db, COLLECTIONS.experience), orderBy('order'));
    const snapshot = await withTimeout(getDocs(q));
    return snapshot.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        company: data.company ?? '',
        role: data.role ?? '',
        description: data.description ?? '',
        startDate: data.startDate ?? '',
        endDate: data.endDate ?? '',
        isCurrent: Boolean(data.isCurrent),
        technologies: Array.isArray(data.technologies) ? data.technologies : [],
        order: Number(data.order ?? 0),
      };
    });
  } catch (error) {
    logFetchWarning('experiences', error);
    return [];
  }
}

export async function getServicesSection(): Promise<ServicesSection | null> {
  try {
    const docRef = doc(db, COLLECTIONS.servicesSection, 'main');
    const snap = await withTimeout(getDoc(docRef));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      sectionTag: data.sectionTag ?? '// SERVICES',
      mainTitle: data.mainTitle ?? '',
      subTitle: data.subTitle ?? '',
    };
  } catch (error) {
    logFetchWarning('services section', error);
    return null;
  }
}

export async function getServices(): Promise<Service[]> {
  try {
    const q = query(collection(db, COLLECTIONS.services), orderBy('order'));
    const snapshot = await withTimeout(getDocs(q));
    return snapshot.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        title: data.title ?? '',
        description: data.description ?? '',
        iconName: data.iconName ?? '',
        order: Number(data.order ?? 0),
      };
    });
  } catch (error) {
    logFetchWarning('services', error);
    return [];
  }
}

export async function getBlogSection(): Promise<BlogSection | null> {
  try {
    const docRef = doc(db, COLLECTIONS.blogSection, 'main');
    const snap = await withTimeout(getDoc(docRef));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      sectionTag: data.sectionTag ?? '// BLOG',
      mainTitle: data.mainTitle ?? '',
      subTitle: data.subTitle ?? '',
    };
  } catch (error) {
    logFetchWarning('blog section', error);
    return null;
  }
}

export async function getBlogs(): Promise<BlogPost[]> {
  try {
    const q = query(collection(db, COLLECTIONS.blogs), orderBy('order'));
    const snapshot = await withTimeout(getDocs(q));
    return snapshot.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: data.title ?? '',
          excerpt: data.excerpt ?? '',
          category: data.category ?? '',
          publishedAt: data.publishedAt ?? '',
          readTimeMinutes: Number(data.readTimeMinutes ?? 0),
          url: data.url ?? '',
          order: Number(data.order ?? 0),
          isPublished: data.isPublished !== false,
        };
      })
      .filter((post) => post.isPublished);
  } catch (error) {
    logFetchWarning('blogs', error);
    return [];
  }
}

export async function getContactSection(): Promise<ContactSection | null> {
  noStore();
  try {
    const docRef = doc(db, COLLECTIONS.contactSection, 'main');
    const snap = await withTimeout(getDoc(docRef));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      sectionTag: data.sectionTag ?? '// CONTACT',
      mainTitle: data.mainTitle ?? '',
      subTitle: data.subTitle ?? '',
    };
  } catch (error) {
    logFetchWarning('contact section', error);
    return null;
  }
}

export async function getContact(): Promise<Contact | null> {
  noStore();
  try {
    const docRef = doc(db, COLLECTIONS.contact, 'main');
    const snap = await withTimeout(getDoc(docRef));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      email: data.email ?? '',
      whatsapp: data.whatsapp ?? '',
      website: data.website ?? '',
      instagram: data.instagram ?? '',
      github: data.github ?? '',
      linkedin: data.linkedin ?? '',
      facebook: data.facebook ?? '',
      twitter: data.twitter ?? '',
      youtube: data.youtube ?? '',
    };
  } catch (error) {
    logFetchWarning('contact', error);
    return null;
  }
}

export async function getSocialLinks(): Promise<SocialLink[]> {
  try {
    const q = query(collection(db, COLLECTIONS.socialLinks), orderBy('order'));
    const snapshot = await withTimeout(getDocs(q));
    return snapshot.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        platform: data.platform ?? '',
        url: data.url ?? '',
        iconName: data.iconName ?? '',
        order: Number(data.order ?? 0),
      };
    });
  } catch (error) {
    logFetchWarning('social links', error);
    return [];
  }
}

export async function getAllPortfolioData() {
  const [profile, about, projectsSection, skillsSection, skills, projects, experienceSection, experiences, servicesSection, services, blogSection, blogs, contactSection, contact] =
    await Promise.allSettled([
    getProfile(),
    getAbout(),
    getProjectsSection(),
    getSkillsSection(),
    getSkills(),
    getProjects(),
    getExperienceSection(),
    getExperiences(),
    getServicesSection(),
    getServices(),
    getBlogSection(),
    getBlogs(),
    getContactSection(),
    getContact(),
  ]);

  return {
    profile: profile.status === 'fulfilled' ? profile.value : null,
    about: about.status === 'fulfilled' ? about.value : null,
    projectsSection: projectsSection.status === 'fulfilled' ? projectsSection.value : null,
    skillsSection: skillsSection.status === 'fulfilled' ? skillsSection.value : null,
    skills: skills.status === 'fulfilled' ? skills.value : [],
    projects: projects.status === 'fulfilled' ? projects.value : [],
    experienceSection: experienceSection.status === 'fulfilled' ? experienceSection.value : null,
    experiences: experiences.status === 'fulfilled' ? experiences.value : [],
    servicesSection: servicesSection.status === 'fulfilled' ? servicesSection.value : null,
    services: services.status === 'fulfilled' ? services.value : [],
    blogSection: blogSection.status === 'fulfilled' ? blogSection.value : null,
    blogs: blogs.status === 'fulfilled' ? blogs.value : [],
    contactSection: contactSection.status === 'fulfilled' ? contactSection.value : null,
    contact: contact.status === 'fulfilled' ? contact.value : null,
  };
}
