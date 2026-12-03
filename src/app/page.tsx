import { Facility } from "@/components/sections/Facility";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Process } from "@/components/sections/Process";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { ReferencesSection } from "@/components/sections/ReferencesSection";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Intro />
      <Process />
      <Facility />
      <ReferencesSection />
      <QuoteSection />
    </main>
  );
}
