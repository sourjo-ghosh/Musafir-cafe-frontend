import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create Account — Musafir Cafe",
  description:
    "Create your Musafir Cafe Traveler's Pass and enjoy 25% off your first pickup order.",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
