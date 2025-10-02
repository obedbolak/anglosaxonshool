// app/academics/page.tsx
import type { Metadata } from "next";
import {
  AcademicsHeroSection,
  //   CurriculumOverviewSection,
  SubjectOfferingsSection,
  ExaminationSystemSection,
  //   UniversityPreparationSection,
  //   AcademicCalendarSection,
  //   FacultySection,
  //   AcademicSupportSection,
} from "../components/academics";

export const metadata: Metadata = {
  title: "Academic Programs | Christ the King Anglo-Saxon Boarding College",
  description:
    "Comprehensive academic programs at CTK Anglo-Saxon Boarding College, Cameroon. GCE O/A Levels preparation, university readiness, and excellence in education.",
  keywords:
    "GCE O Levels Cameroon, A Levels preparation, academic programs Cameroon, boarding school curriculum, university preparation Cameroon",
  openGraph: {
    title:
      "Academic Excellence at Christ the King Anglo-Saxon Boarding College",
    description:
      "World-class academic programs preparing students for GCE examinations and university admission in Cameroon and internationally.",
    type: "website",
  },
};

export default function AcademicsPage() {
  return (
    <main>
      <AcademicsHeroSection />
      {/* <CurriculumOverviewSection /> */}
      <SubjectOfferingsSection />
      <ExaminationSystemSection />
      {/* <UniversityPreparationSection />
      <AcademicCalendarSection />
      <FacultySection />
      <AcademicSupportSection /> */}
    </main>
  );
}
