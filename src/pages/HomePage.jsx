import { HeroSection } from '../components/home/HeroSection';
import { HowItWorksSection } from '../components/home/HowItWorksSection';
import { FeaturedCoursesSection } from '../components/home/FeaturedCoursesSection';
import { DestinationsSection } from '../components/home/DestinationsSection';
import { WhyStudyAlignSection } from '../components/home/WhyStudyAlignSection';
import { FinalCtaSection } from '../components/home/FinalCtaSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <HowItWorksSection />
      <FeaturedCoursesSection />
      <DestinationsSection />
      <WhyStudyAlignSection />
      <FinalCtaSection />
    </>
  );
}
