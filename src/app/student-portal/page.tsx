// app/student-portal/page.tsx
import type { Metadata } from "next";
import { StudentDashboard } from "../components/portals/StudentDashboard";

export const metadata: Metadata = {
  title: "Student Portal | Christ the King Anglo-Saxon Boarding College",
  description:
    "Access your academic records, assignments, grades, and school resources through the CTK Anglo-Saxon student portal.",
  keywords:
    "student portal, academic records, assignments, grades, CTK Anglo-Saxon",
  robots: { index: false, follow: false },
};

export default function StudentPortalPage() {
  return (
    <main>
      <StudentDashboard />
    </main>
  );
}
