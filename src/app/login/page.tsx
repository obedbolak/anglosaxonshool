// app/login/page.tsx
import type { Metadata } from "next";
import { LoginForm } from "../components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Login | Christ the King Anglo-Saxon Boarding College",
  description:
    "Access your student or parent portal at CTK Anglo-Saxon Boarding College. Secure login for students, parents, and staff.",
  keywords:
    "student portal login, parent portal, CTK Anglo-Saxon login, school portal Cameroon",
  robots: { index: false, follow: false }, // Don't index login pages
};

export default function LoginPage() {
  return (
    <main>
      <LoginForm />
    </main>
  );
}
