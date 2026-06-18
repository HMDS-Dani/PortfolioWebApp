import { getAllPortfolioData } from '@/lib/firebase/services';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import ServicesSection from '@/components/sections/ServicesSection';
import BlogSection from '@/components/sections/BlogSection';
import ContactSection from '@/components/sections/ContactSection';

export const revalidate = 60;

export default async function HomePage() {
  const {
    profile,
    about,
    projectsSection,
    skillsSection,
    skills,
    projects,
    experienceSection,
    experiences,
    servicesSection,
    services,
    blogSection,
    blogs,
    contactSection,
    contact,
  } = await getAllPortfolioData();

  return (
    <>
      <Navbar profile={profile} />
      <main>
        <HeroSection profile={profile} skills={skills} />
        <AboutSection about={about} />
        <ProjectsSection projects={projects} section={projectsSection} />
        <SkillsSection skills={skills} section={skillsSection} />
        <ExperienceSection experiences={experiences} section={experienceSection} />
        <ServicesSection services={services} section={servicesSection} />
        <BlogSection blogs={blogs} section={blogSection} />
        <ContactSection contact={contact} section={contactSection} />
      </main>
      <Footer profile={profile} contact={contact} />
    </>
  );
}
