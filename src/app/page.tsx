// app/page.tsx
import { HeroSection } from "./components/home/HeroSection";
import { WelcomeSection } from "./components/home/WelcomeSection";

import { AcademicExcellenceSection } from "./components/home/AcademicExcellenceSection";
import { BoardingLifeSection } from "./components/home/BoardingLifeSection";
import { FacilitiesSection } from "./components/home/FacilitiesSection";
import { TestimonialsSection } from "./components/home/TestimonialsSection";
import { NewsEventsSection } from "./components/home/NewsEventsSection";
import { AdmissionsSection } from "./components/home/AdmissionsSection";
import { FAQSection } from "./components/home/FAQSection";
import { CallToActionSection } from "./components/home/CallToActionSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <WelcomeSection />
      <AcademicExcellenceSection />
      <BoardingLifeSection />
      <FacilitiesSection />
      <TestimonialsSection />
      <NewsEventsSection />
      <AdmissionsSection />
      <FAQSection />
      <CallToActionSection />
    </main>
  );
}
