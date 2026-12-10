"use client";

import { useState, type ChangeEvent, type ReactNode } from "react";
import { LuEye, LuEyeOff } from "react-icons/lu";

export const AUTH_LABEL_CLASS =
  "font-label text-xs leading-4 tracking-[0.5px] font-semibold text-light-on-surface";

export const AUTH_INPUT_CLASS =
  "w-full rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-base leading-6 tracking-[0.15px] px-4 py-3 placeholder:text-light-on-surface-variant/60 focus:border-light-primary focus:outline-none focus:ring-0";

export const AUTH_SUBMIT_BUTTON_CLASS =
  "w-full inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-label text-sm leading-5 tracking-[0.25px] font-semibold transition-colors duration-[180ms] ease-out hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary";

interface PasswordFieldProps {
  id: string;
  name: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  autoComplete: string;
  label?: string;
  rightSlot?: ReactNode;
}

/**
 * Password input with accessible visibility toggle matching the Musafir Cafe auth design.
 */
export function PasswordField({
  id,
  name,
  value,
  onChange,
  placeholder,
  autoComplete,
  label = "Password",
  rightSlot,
}: PasswordFieldProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className={AUTH_LABEL_CLASS}>
          {label}
        </label>
        {rightSlot}
      </div>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={showPassword ? "text" : "password"}
          required
          autoComplete={autoComplete}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`${AUTH_INPUT_CLASS} pr-12`}
        />
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          aria-label={showPassword ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-full text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-[180ms]"
        >
          {showPassword ? (
            <LuEyeOff className="w-4 h-4" aria-hidden="true" />
          ) : (
            <LuEye className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
