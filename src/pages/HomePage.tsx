import HeroSection from '@/sections/home/HeroSection';
import HowItWorksSection from '@/sections/home/HowItWorksSection';
import StatsSection from '@/sections/home/StatsSection';
import PlatformCategoriesSection from '@/sections/home/PlatformCategoriesSection';
import FeaturedAccountsSection from '@/sections/home/FeaturedAccountsSection';
import TestimonialsSection from '@/sections/home/TestimonialsSection';
import SecurityTrustSection from '@/sections/home/SecurityTrustSection';
import CTABannerSection from '@/sections/home/CTABannerSection';

interface HomePageProps {
  preloaderDone: boolean;
}

export default function HomePage({ preloaderDone }: HomePageProps) {
  return (
    <main>
      <HeroSection preloaderDone={preloaderDone} />
      <HowItWorksSection />
      <StatsSection />
      <PlatformCategoriesSection />
      <FeaturedAccountsSection />
      <TestimonialsSection />
      <SecurityTrustSection />
      <CTABannerSection />
    </main>
  );
}
