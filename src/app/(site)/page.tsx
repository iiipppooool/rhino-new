import type { Metadata } from 'next';
import { Hero } from '@/components/marketing/hero';
import { Marquee } from '@/components/marketing/marquee';
import { SpecStrip } from '@/components/infographics/spec-strip';
import { OfferCards } from '@/components/marketing/offer-cards';
import { HowItWorks } from '@/components/marketing/how-it-works';
import { StoryTeaser } from '@/components/marketing/story-teaser';
import { SafetyStrip } from '@/components/marketing/safety-strip';
import { CtaBand } from '@/components/marketing/cta-band';
import { Testimonials } from '@/components/marketing/testimonials';
import { Reveal } from '@/components/ui/motion';

export const metadata: Metadata = {
  description:
    'VRhino brings VR games, fitness and events to your venue. Headsets, a facilitator and everything set up, for parties, schools, youth clubs and boxing gyms across the UK.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <SpecStrip />
      <OfferCards />
      <HowItWorks />
      <StoryTeaser />
      <SafetyStrip />

      <Testimonials
        lead="Two so far, both unprompted. We will add more as we collect them, and nothing goes here that someone did not actually write."
      />

      <CtaBand />
    </>
  );
}
