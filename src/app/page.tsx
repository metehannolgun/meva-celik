import { Facility } from "@/components/sections/Facility";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Process } from "@/components/sections/Process";
import { ProjectsStrip } from "@/components/sections/ProjectsStrip";
import { QuoteSection } from "@/components/sections/QuoteSection";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Intro />
      <Process />
      <ProjectsStrip />
      <Facility />
      <QuoteSection />
    </main>
  );
}
