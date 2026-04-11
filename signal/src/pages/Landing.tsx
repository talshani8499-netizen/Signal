import { useEffect } from 'react';
import { PRE_LAUNCH } from '@/src/config/featureFlags';
import { HeroSection } from '@/src/components/landing/HeroSection';
import { GrowthGap } from '@/src/components/landing/GrowthGap';
import { HowItWorks } from '@/src/components/landing/HowItWorks';
import { GrowthProof } from '@/src/components/landing/GrowthProof';
import { ProductVisual } from '@/src/components/landing/ProductVisual';
import { Testimonials } from '@/src/components/landing/Testimonials';
import { PricingSection } from '@/src/components/landing/PricingSection';
import { FinalCTA } from '@/src/components/landing/FinalCTA';
import { StickyBottomBar } from '@/src/components/landing/StickyBottomBar';
import { track } from '@/src/lib/analytics';

export default function Landing() {
  useEffect(() => {
    track('landing_page_viewed');
  }, []);

  return (
    <div className="flex flex-col items-center w-full selection:bg-lilac/30">
      <div className="w-full">
        <div id="hero-cta-area">
          <HeroSection />
        </div>
        <GrowthGap />
        <HowItWorks />
        <GrowthProof />
        <ProductVisual />
        <Testimonials />
        {!PRE_LAUNCH && <PricingSection />}
        <FinalCTA />
      </div>
      <StickyBottomBar />
    </div>
  );
}
