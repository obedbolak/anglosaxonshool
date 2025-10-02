// app/campus-life/page.tsx
import type { Metadata } from "next";
import {
  //   CampusLifeHeroSection,
  //   BoardingLifeDetailSection,
  DailyScheduleSection,
  //   ExtracurricularSection,
  CulturalActivitiesSection,
  //   SportsSection,
  //   WellnessSection,
  //   StudentSupportSection,
} from "../components/campus-life";

export const metadata: Metadata = {
  title: "Campus Life | Christ the King Anglo-Saxon Boarding College",
  description:
    "Discover vibrant campus life at CTK Anglo-Saxon Boarding College in Cameroon. Boarding facilities, cultural activities, sports, and student support services.",
  keywords:
    "boarding life Cameroon, campus activities, student life Bamenda, boarding school Cameroon, cultural activities",
  openGraph: {
    title: "Campus Life at Christ the King Anglo-Saxon Boarding College",
    description:
      "Experience rich campus life with modern boarding facilities, cultural diversity, and comprehensive student support in Cameroon.",
    type: "website",
  },
};

export default function CampusLifePage() {
  return (
    <main>
      {/* <CampusLifeHeroSection />
      <BoardingLifeDetailSection /> */}
      <DailyScheduleSection />
      {/* <ExtracurricularSection /> */}
      <CulturalActivitiesSection />
      {/* <SportsSection />
      <WellnessSection />
      <StudentSupportSection /> */}
    </main>
  );
}
