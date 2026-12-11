import AboutPhilosophy from "@/components/AboutPhilosophy";
import Footer from "@/components/Footer";
import GuestStories from "@/components/GuestStories";
import HandcraftedCorner from "@/components/HandcraftedCorner";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import RouteConnector from "@/components/RouteConnector";
import SignatureBrews from "@/components/SignatureBrews";
import VisitUs from "@/components/VisitUs";
import WelcomePromo from "@/components/WelcomePromo";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col paper-grain overflow-x-hidden">
      <Navbar />

      <main id="top" className="flex-1">
        <Hero />
        <WelcomePromo />
        <RouteConnector variant="primary-top" />
        <SignatureBrews />
        <RouteConnector variant="tertiary-bottom" />
        <HandcraftedCorner />
        <RouteConnector variant="primary-bottom" padTop />
        <GuestStories />
        <AboutPhilosophy />
        <VisitUs />
      </main>

      <Footer />
    </div>
  );
}
