import type { Metadata } from "next";

import AuthPageShell from "@/modules/auth/ui/AuthPageShell";
import RegisterForm from "@/modules/auth/ui/RegisterForm";

export const metadata: Metadata = {
  title: "Create your account · Wedding Invitations",
  description: "Create your account and start designing your wedding invitation.",
};

export default function RegisterPage() {
  return (
    <AuthPageShell activePage="register">
      <RegisterForm />
    </AuthPageShell>
  );
}
