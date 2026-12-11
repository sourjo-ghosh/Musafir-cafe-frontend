import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "@/components/login/LoginForm";
import { login } from "@/services/auth.services";

export const metadata: Metadata = {
  title: "Sign In — Musafir Cafe",
  description:
    "Sign in to Musafir Cafe to view your saved orders, table notes, and Traveler's Pass.",
};

export interface LoginPayload {
  email: string;
  password: string;
}

export default async function LoginPage() {
  async function handleLogin(formData: FormData) {
    "use server";

    const payload: LoginPayload = {
      email: String(formData.get("email") ?? "").trim(),
      password: String(formData.get("password") ?? ""),
    };

    console.log("Login payload on server:", payload);
    try {
        const user = await login(payload);
    } catch (error) {
        if (error instanceof Error) {
            console.log(error.message);
        }
    }
  }

  return (
    <AuthShell activeMode="signin">
      <LoginForm action={handleLogin} />
    </AuthShell>
  );
}
