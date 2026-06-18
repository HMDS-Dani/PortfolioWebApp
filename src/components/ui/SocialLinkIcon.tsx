import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaDribbble,
  FaBehance,
  FaGlobe,
  FaEnvelope,
  FaWhatsapp,
} from 'react-icons/fa';

interface SocialLinkIconProps {
  iconName: string;
  size?: number;
}

const iconMap: Record<string, React.ComponentType<{ size?: number }>> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  twitter: FaTwitter,
  instagram: FaInstagram,
  youtube: FaYoutube,
  dribbble: FaDribbble,
  behance: FaBehance,
  email: FaEnvelope,
  globe: FaGlobe,
  website: FaGlobe,
  whatsapp: FaWhatsapp,
};

export default function SocialLinkIcon({ iconName, size = 20 }: SocialLinkIconProps) {
  const Icon = iconMap[iconName.toLowerCase()] ?? FaGlobe;
  return <Icon size={size} />;
}
