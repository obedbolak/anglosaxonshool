// app/contact/page.tsx
import type { Metadata } from "next";
import {
  //   ContactHeroSection,
  ContactInformationSection,
  //   ContactFormSection,
  //   LocationMapSection,
  //   VisitingHoursSection,
} from "../components/contact";

export const metadata: Metadata = {
  title: "Contact Us | Christ the King Anglo-Saxon Boarding College",
  description:
    "Contact Christ the King Anglo-Saxon Boarding College in Cameroon. Get directions, office hours, phone numbers, and admission inquiries.",
  keywords:
    "contact boarding school Cameroon, CTK Anglo-Saxon contact, school address Cameroon, admission inquiries",
  openGraph: {
    title: "Contact Christ the King Anglo-Saxon Boarding College",
    description:
      "Get in touch with us for admissions, inquiries, or to schedule a campus visit.",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <main>
      {/* <ContactHeroSection /> */}
      <ContactInformationSection />
      {/* <ContactFormSection />
      <LocationMapSection />
      <VisitingHoursSection /> */}
    </main>
  );
}
