import PortfolioImage from '@/components/ui/PortfolioImage';
import { getDisplayName } from '@/lib/utils';
import type { Profile, Skill } from '@/types';

interface HeroMockupProps {
  profile: Profile | null;
  firstName: string;
  roleLine: string;
  bio: string;
  badges: Skill[];
  location: string | null;
}

export default function HeroMockup({
  profile,
  firstName,
  roleLine,
  bio,
  badges,
  location,
}: HeroMockupProps) {
  void roleLine;
  void bio;
  void badges;
  void location;
  const name = getDisplayName(profile) || firstName || 'Portfolio';
  const framePreviewSrc = '/images/frame-home-preview.png';

  return (
    <div className="hero-mockup" aria-hidden="true">
      <div className="hero-mockup__glow" />

      <div className="hero-mockup__laptop">
        <div className="hero-mockup__lid">
          <div className="hero-mockup__screen">
            <PortfolioImage
              src={framePreviewSrc}
              alt={`${name} website preview`}
              fill
              className="hero-mockup__frame-shot"
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 1024px) 88vw, 800px"
              priority
            />
            <div className="hero-mockup__screen-tint" />
          </div>
          <div className="hero-mockup__bezel-shine" />
        </div>

        <div className="hero-mockup__base">
          <div className="hero-mockup__trackpad" />
        </div>
        <div className="hero-mockup__shadow" />
      </div>

      {/* Phone */}
      <div className="hero-mockup__phone">
        <div className="hero-mockup__phone-screen">
          <PortfolioImage
            src={framePreviewSrc}
            alt={`${name} mobile preview`}
            fill
            className="hero-mockup__phone-shot"
            style={{ objectFit: 'cover' }}
            sizes="220px"
          />
          <div className="hero-mockup__phone-tint" />
        </div>
      </div>
    </div>
  );
}

