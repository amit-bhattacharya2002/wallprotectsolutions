import { pageMetadata } from "@/app/lib/metadata";
import {
  Header,
  Hero,
  HeroTrustLine,
  Services,
  WhyFRP,
  Projects,
  Contact,
  Footer,
  FeaturedHealthcareProject,
  HealthcareApplications,
  ManufacturerStrip,
  PreConstructionCTA,
  ResourcesPreview,
  Testimonials,
} from "./components";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata("/", {
  // Homepage keeps the layout's default title; set only its self-canonical.
  alternates: { canonical: "/" },
});

export default function Home() {
  return (
    <>
      <Header />
      <main className="home-page">
        <Hero />
        <HeroTrustLine />
        <Services />
        <HealthcareApplications />
        <Projects />
        <FeaturedHealthcareProject />
        <WhyFRP />
        <Testimonials />
        <ManufacturerStrip />
        <PreConstructionCTA />
        <ResourcesPreview />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
