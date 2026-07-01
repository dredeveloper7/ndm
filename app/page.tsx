import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { ServicesSection } from "@/components/services-section";
import { LifeSection } from "@/components/life-section";
import { AboutSection } from "@/components/about-section";
import { ConnectSection } from "@/components/connect-section";
import { EventsSection } from "@/components/events-section";
import { CTASection } from "@/components/cta-section";
import { LocationSection } from "@/components/location-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ServicesSection />
      <LifeSection />
      <AboutSection />
      <ConnectSection />
      <EventsSection />
      <CTASection />
      <LocationSection />
      <Footer />
    </main>
  );
}
