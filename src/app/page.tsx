import { CinematicIntro } from "@/components/intro/CinematicIntro";
import { HeroSection } from "@/components/hero/HeroSection";
import { MoodSelectorSection } from "@/components/discovery/MoodSelectorSection";
import { CommunityWallSection } from "@/components/community/CommunityWallSection";
import { EventDiscoverySection } from "@/components/events/EventDiscoverySection";
import { FindYourCircleWidget } from "@/components/discovery/FindYourCircleWidget";
import { UniverseShowcaseSection } from "@/components/initiatives/UniverseShowcaseSection";
import { SurpriseMeSection } from "@/components/discovery/SurpriseMeSection";
import { CampusAndBrandsSection } from "@/components/campus/CampusAndBrandsSection";
import { FinalCtaSection } from "@/components/shared/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <CinematicIntro />
      <HeroSection />
      <MoodSelectorSection />
      <CommunityWallSection />
      <EventDiscoverySection />
      <FindYourCircleWidget />
      <UniverseShowcaseSection />
      <SurpriseMeSection />
      <CampusAndBrandsSection />
      <FinalCtaSection />
    </>
  );
}
