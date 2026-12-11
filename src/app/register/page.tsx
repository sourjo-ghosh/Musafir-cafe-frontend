import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import RegisterForm from "@/components/register/RegisterForm";
import { register } from "@/services/auth.services";

export const metadata: Metadata = {
  title: "Create Account — Musafir Cafe",
  description:
    "Create your Musafir Cafe Traveler's Pass and enjoy 25% off your first pickup order.",
};

export interface RegisterPayload {
  first_name: string;
  last_name: string;
  email: string;
  role: string
  phone_number: string;
  address: string;
  password: string;
}

export default async function RegisterPage() {
  async function handleRegister(formData: FormData) {
    "use server";

    const payload: RegisterPayload = {
      first_name: String(formData.get("first_name") ?? "").trim(),
      last_name: String(formData.get("last_name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      role: "customer",
      phone_number: String(formData.get("phone_number") ?? "").trim(),
      address: String(formData.get("address") ?? "").trim(),
      password: String(formData.get("password") ?? ""),
    };

    console.log("Register payload on server:", payload);
    try {
      const user = await register(payload);
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);
      }
    }
  }

  return (
    <AuthShell activeMode="register">
      <RegisterForm action={handleRegister} />
    </AuthShell>
  );
}

