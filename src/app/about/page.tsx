// app/about/page.tsx - Updated with metadata
import type { Metadata } from "next";
import {
  AboutHeroSection,
  MissionVisionSection,
  HistorySection,
  LeadershipSection,
  CoreValuesSection,
  AchievementsSection,
  CampusOverviewSection,
  WhyChooseUsSection,
} from "../components/about";

export const metadata: Metadata = {
  title: "About Us | Christ the King Anglo-Saxon Boarding College",
  description:
    "Learn about Christ the King Anglo-Saxon Boarding College - our mission, vision, history, leadership team, and commitment to academic excellence since 2008.",
  keywords:
    "boarding school Nigeria, about CTK Anglo-Saxon, school history, mission vision, leadership team, Lagos boarding school",
  openGraph: {
    title: "About Christ the King Anglo-Saxon Boarding College",
    description:
      "Discover our 15+ years of educational excellence, outstanding leadership team, and beautiful campus facilities.",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <main>
      <AboutHeroSection />
      <MissionVisionSection />
      <HistorySection />
      <LeadershipSection />
      <CoreValuesSection />
      <AchievementsSection />
      <CampusOverviewSection />
      <WhyChooseUsSection />
    </main>
  );
}
