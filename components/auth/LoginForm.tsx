"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import type { ILoginPayload } from "@/app/types/auth.types";
import {
  AUTH_INPUT_CLASS,
  AUTH_LABEL_CLASS,
  AUTH_SUBMIT_BUTTON_CLASS,
  PasswordField,
} from "@/components/auth/PasswordField";
import { authService } from "@/app/services/auth.services";

/**
 * Customer sign-in form typed against ILoginPayload.
 */
export function LoginForm() {
  const [formData, setFormData] = useState<ILoginPayload>({
    email: "",
    password: "",
  });
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const user = await authService.login(formData)
    } catch (err) {
      if (err instanceof Error) {
        setFeedback(err.message);
      }
    }
  };

  return (
    <section
      aria-labelledby="signin-heading"
      className="flex flex-col gap-gutter-lg"
    >
      <div className="flex flex-col gap-1">
        <h2
          id="signin-heading"
          className="font-headline text-[28px] leading-9 font-medium text-light-on-surface"
        >
          Welcome back, traveler
        </h2>
        <p className="font-body text-sm leading-5 tracking-[0.25px] text-light-on-surface-variant">
          Sign in to view your saved orders and table notes.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
        <label className="flex flex-col gap-1.5">
          <span className={AUTH_LABEL_CLASS}>Email address</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="elena@example.com"
            value={formData.email}
            onChange={handleChange}
            className={AUTH_INPUT_CLASS}
          />
        </label>

        <PasswordField
          id="signin-password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
          autoComplete="current-password"
          rightSlot={
            <a
              href="#forgot"
              className="font-label text-[11px] leading-4 tracking-[0.5px] font-medium text-light-primary hover:underline"
            >
              Forgot password?
            </a>
          }
        />

        <button type="submit" className={AUTH_SUBMIT_BUTTON_CLASS}>
          <span>Sign In</span>
        </button>
      </form>

      {feedback && (
        <p
          className="font-script text-[26px] leading-8 font-medium text-light-primary text-center"
          role="status"
        >
          {feedback}
        </p>
      )}
    </section>
  );
}
