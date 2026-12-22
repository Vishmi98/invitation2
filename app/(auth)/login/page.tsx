import type { Metadata } from "next";

import AuthPageShell from "@/modules/auth/ui/AuthPageShell";
import LoginForm from "@/modules/auth/ui/LoginForm";

export const metadata: Metadata = {
  title: "Log in · Wedding Invitations",
  description: "Log in to continue designing your wedding invitation.",
};

export default function LoginPage() {
  return (
    <AuthPageShell activePage="login">
      <LoginForm />
    </AuthPageShell>
  );
}
