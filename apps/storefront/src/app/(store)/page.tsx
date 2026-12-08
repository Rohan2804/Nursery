import { GardenStore } from "@/components/home/GardenStore";
import { CategoryCircles } from "@/components/home/CategoryCircles";
import { GuidesTeaser } from "@/components/home/GuidesTeaser";
import { HeroBanner } from "@/components/home/HeroBanner";
import { BestsellerRail, CollectionRail } from "@/components/home/HomeRails";
import { PlantFinder } from "@/components/home/PlantFinder";
import { Preferences } from "@/components/home/Preferences";
import { RoomsGrid } from "@/components/home/RoomsGrid";
import { ServicesBanner } from "@/components/home/ServicesBanner";
import { TrustStrip } from "@/components/home/TrustStrip";
import { VisitBanner } from "@/components/home/VisitBanner";

export default function Home() {
  return (
    <main>
      <HeroBanner />
      <CategoryCircles />
      <TrustStrip />
      <BestsellerRail />
      <GardenStore />
      <Preferences />
      <ServicesBanner />
      <CollectionRail slug="easy-care-plants" title="Perfect for beginners" subtitle="Forgiving plants that thrive even if you forget to water" />
      <PlantFinder />
      <RoomsGrid />
      <CollectionRail slug="pet-friendly-plants" title="Safe for pets" subtitle="Non-toxic picks for homes with cats and dogs" />
      <GuidesTeaser />
      <VisitBanner />
    </main>
  );
}
