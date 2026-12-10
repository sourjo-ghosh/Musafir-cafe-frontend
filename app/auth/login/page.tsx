import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Sign In — Musafir Cafe",
  description:
    "Sign in to your Musafir Cafe Traveler's Pass to view saved orders and table notes.",
};

export default function LoginPage() {
  return <LoginForm />;
}
