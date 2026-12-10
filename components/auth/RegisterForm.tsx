"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { LuTicket } from "react-icons/lu";
import type { IRegisterPayload } from "@/app/types/auth.types";
import {
  AUTH_INPUT_CLASS,
  AUTH_LABEL_CLASS,
  AUTH_SUBMIT_BUTTON_CLASS,
  PasswordField,
} from "@/components/auth/PasswordField";
import { authService } from "@/app/services/auth.services";

/**
 * Customer registration form typed against IRegisterPayload.
 */
export function RegisterForm() {
  const [formData, setFormData] = useState<IRegisterPayload>({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    phone_number: "",
    address: "",
  });
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(formData)
    try {
      const user = await authService.register(formData)
    } catch (err) {
      if (err instanceof Error) {
        setFeedback(err.message);
      }
    }
  };

  return (
    <section
      aria-labelledby="register-heading"
      className="flex flex-col gap-gutter-lg"
    >
      <div className="flex flex-col gap-1">
        <h2
          id="register-heading"
          className="font-headline text-[28px] leading-9 font-medium text-light-on-surface"
        >
          Pull up a chair
        </h2>
        <p className="font-body text-sm leading-5 tracking-[0.25px] text-light-on-surface-variant">
          Join Musafir Cafe and enjoy 25% off your first pickup order.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <label className="flex flex-col gap-1.5">
            <span className={AUTH_LABEL_CLASS}>First name</span>
            <input
              name="first_name"
              type="text"
              required
              autoComplete="given-name"
              placeholder="Aarav"
              value={formData.first_name}
              onChange={handleChange}
              className={AUTH_INPUT_CLASS}
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className={AUTH_LABEL_CLASS}>Last name</span>
            <input
              name="last_name"
              type="text"
              required
              autoComplete="family-name"
              placeholder="Mehta"
              value={formData.last_name}
              onChange={handleChange}
              className={AUTH_INPUT_CLASS}
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <label className="flex flex-col gap-1.5">
            <span className={AUTH_LABEL_CLASS}>Email address</span>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="aarav@example.com"
              value={formData.email}
              onChange={handleChange}
              className={AUTH_INPUT_CLASS}
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className={AUTH_LABEL_CLASS}>Phone number</span>
            <input
              name="phone_number"
              type="tel"
              required
              autoComplete="tel"
              placeholder="+1 (555) 234-5678"
              value={formData.phone_number}
              onChange={handleChange}
              className={AUTH_INPUT_CLASS}
            />
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className={AUTH_LABEL_CLASS}>Address</span>
          <input
            name="address"
            type="text"
            required
            autoComplete="street-address"
            placeholder="418 Elmwood Corner, Apt 2B"
            value={formData.address}
            onChange={handleChange}
            className={AUTH_INPUT_CLASS}
          />
        </label>

        <PasswordField
          id="register-password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="At least 8 characters"
          autoComplete="new-password"
        />

        <button type="submit" className={AUTH_SUBMIT_BUTTON_CLASS}>
          <span>Create Account</span>
        </button>
      </form>

      <div className="rounded-md bg-light-surface-container-high border border-dashed border-light-outline px-4 py-3 flex items-center gap-3">
        <LuTicket
          className="w-4 h-4 text-light-primary shrink-0"
          aria-hidden="true"
        />
        <p className="font-body text-sm leading-5 tracking-[0.25px] text-light-on-surface-variant">
          25% welcome discount applies automatically to your first order.
        </p>
      </div>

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
