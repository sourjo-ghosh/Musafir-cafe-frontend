import { AboutSection } from "@/components/home/AboutSection";
import { HandcraftedSection } from "@/components/home/HandcraftedSection";
import { HeroSection } from "@/components/home/HeroSection";
import { PromoStrip } from "@/components/home/PromoStrip";
import { RouteConnector } from "@/components/home/RouteConnector";
import { SignatureBrewsSection } from "@/components/home/SignatureBrewsSection";
import { StoriesSection } from "@/components/home/StoriesSection";
import { VisitSection } from "@/components/home/VisitSection";

/**
 * Musafir Cafe Homepage (React Server Component).
 *
 * All editorial sections render on the server; only interactive leaf buttons,
 * the Guest Wall modal, and the shared Order Bag drawer hydrate on the client.
 */
export default function Home() {
  return (
    <main id="top" className="flex-1">
      {/* Hero Banner */}
      <HeroSection />

      {/* First-Order Welcome Promo Strip */}
      <PromoStrip />

      {/* Dotted Route Line Connector */}
      <RouteConnector
        topDotClass="w-2 h-2 bg-light-primary"
        bottomDotClass="w-1.5 h-1.5 bg-light-outline"
      />

      {/* Signature Brews Catalog */}
      <SignatureBrewsSection />

      {/* Dotted Route Line Connector */}
      <RouteConnector
        topDotClass="w-1.5 h-1.5 bg-light-outline"
        bottomDotClass="w-2 h-2 bg-light-tertiary"
      />

      {/* Handcrafted Corner Shelf */}
      <HandcraftedSection />

      {/* Dotted Route Line Connector */}
      <RouteConnector
        withTopPadding
        topDotClass="w-1.5 h-1.5 bg-light-outline"
        bottomDotClass="w-2 h-2 bg-light-primary"
      />

      {/* Guest Wall Stories */}
      <StoriesSection />

      {/* About / Philosophy */}
      <AboutSection />

      {/* Visit Us & Map Card */}
      <VisitSection />
    </main>
  );
}
