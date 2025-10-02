// app/register/page.tsx
import type { Metadata } from "next";
import { RegisterForm } from "../components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Register | Christ the King Anglo-Saxon Boarding College",
  description:
    "Create a new account for CTK Anglo-Saxon parent or student portal. Secure registration for school community members.",
  keywords:
    "register school portal, CTK Anglo-Saxon registration, parent account, student account",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return (
    <main>
      <RegisterForm />
    </main>
  );
}
