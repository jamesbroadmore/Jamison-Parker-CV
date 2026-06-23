import { Nav } from "@/components/Nav";
import { ScrollProgress } from "@/components/Reveal";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { WhyHire } from "@/components/WhyHire";
import { Career } from "@/components/Career";
import { Skills } from "@/components/Skills";
import { Ventures } from "@/components/Ventures";
import { Education } from "@/components/Education";
import { Interests } from "@/components/Interests";
import { Marquee } from "@/components/Marquee";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Landing() {
  return (
    <main className="bg-ink min-h-screen font-body text-white" data-testid="landing-page">
      <ScrollProgress />
      <Nav />
      <Hero />
      <Stats />
      <WhyHire />
      <Career />
      <Skills />
      <Ventures />
      <Education />
      <Interests />
      <Marquee />
      <Contact />
      <Footer />
    </main>
  );
}
