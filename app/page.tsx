import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Hero } from '@/components/Hero';
import { LocalStory } from '@/components/LocalStory';
import { BenefitsStrip } from '@/components/BenefitsStrip';
import { FeaturedProperties } from '@/components/FeaturedProperties';
import { WhatIs110024 } from '@/components/WhatIs110024';
import { Explore110024 } from '@/components/Explore110024';
import { OriginStoryTeaser } from '@/components/OriginStoryTeaser';
import { OurServices } from '@/components/OurServices';
import { CustomizedDeeds } from '@/components/CustomizedDeeds';
import { ServicesAtAGlance } from '@/components/ServicesAtAGlance';
import { ExpertGuideCTA } from '@/components/ExpertGuideCTA';
import { SaveMyMoney } from '@/components/SaveMyMoney';
// TODO: re-enable. Section is temporarily hidden on the homepage.
// import { StrategicPartnerships } from '@/components/StrategicPartnerships';
import { WhyInvest } from '@/components/WhyInvest';
import { CalculatorsSection } from '@/components/CalculatorsSection';
import { PropertySearchSection } from '@/components/PropertySearchSection';
import { TrustStats } from '@/components/TrustStats';
import { Insights } from '@/components/Insights';
import { FinalCTA } from '@/components/FinalCTA';

export const metadata: Metadata = pageMetadata({
  title: '110024.com - The Home of Real Estate in 110024',
  description:
    'Buy, sell or rent property in South Delhi Pincode 110024. Verified builder floors, flats, shops and land in Lajpat Nagar, Defence Colony, Amar Colony and Central Market.',
  path: '/',
});

export default function Home() {
  return (
    <>
      <Hero />
      <LocalStory />
      <FeaturedProperties />
      <WhatIs110024 />
      <SaveMyMoney />
      <OurServices />
      <BenefitsStrip />
      <CustomizedDeeds />
      <ServicesAtAGlance />
      <ExpertGuideCTA />
      <Explore110024 />
      <OriginStoryTeaser />
      {/* <StrategicPartnerships /> */}
      <WhyInvest />
      <CalculatorsSection />
      <PropertySearchSection />
      <TrustStats />
      <Insights />
      <FinalCTA />
    </>
  );
}
