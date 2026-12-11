"use client";

import { useState } from "react";
import { PasswordEyeIcon } from "@/components/auth/PasswordEyeIcon";

interface PasswordInputProps {
  id: string;
  name: string;
  autoComplete: string;
  placeholder: string;
  required?: boolean;
}

export default function PasswordInput({
  id,
  name,
  autoComplete,
  placeholder,
  required = true,
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative">
      <input
        id={id}
        name={name}
        type={showPassword ? "text" : "password"}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="w-full rounded-md border border-outline-variant bg-surface text-on-surface font-body text-body-sm sm:text-body-md px-3.5 py-2.5 sm:px-4 sm:py-3 pr-12 placeholder:text-on-surface-variant/60 outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors duration-180"
      />
      <button
        type="button"
        onClick={() => setShowPassword((prev) => !prev)}
        aria-label={showPassword ? "Hide password" : "Show password"}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors duration-180"
      >
        <PasswordEyeIcon visible={showPassword} />
      </button>
    </div>
  );
}
