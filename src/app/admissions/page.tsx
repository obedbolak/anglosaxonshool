// app/admissions/page.tsx
import type { Metadata } from "next";
import {
  //   AdmissionsHeroSection,
  AdmissionRequirementsSection,
  //   AdmissionProcessSection,
  //   FeesStructureSection,
  //   ScholarshipsSection,
  //   ApplicationFormSection,
  //   ImportantDatesSection,
} from "../components/admissions";

export const metadata: Metadata = {
  title: "Admissions | Christ the King Anglo-Saxon Boarding College",
  description:
    "Apply to CTK Anglo-Saxon Boarding College in Cameroon. Admission requirements, fees, scholarships, and application process for 2025/2026 academic year.",
  keywords:
    "boarding school admissions Cameroon, CTK Anglo-Saxon application, school fees Cameroon, scholarships boarding school",
  openGraph: {
    title: "Admissions - Christ the King Anglo-Saxon Boarding College",
    description:
      "Join our community of excellence. Applications now open for 2025/2026 academic year.",
    type: "website",
  },
};

export default function AdmissionsPage() {
  return (
    <main>
      {/* <AdmissionsHeroSection /> */}
      <AdmissionRequirementsSection />
      {/* <AdmissionProcessSection />
      <FeesStructureSection />
      <ScholarshipsSection />
      <ApplicationFormSection />
      <ImportantDatesSection /> */}
    </main>
  );
}
