"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const AUTH_TABS = [
  { href: "/auth/login", label: "Sign In" },
  { href: "/auth/register", label: "Create Account" },
] as const;

/**
 * Segmented route switcher between Sign In (/auth/login) and Create Account (/auth/register).
 */
export function AuthTabSwitcher() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col gap-gutter-md">
      <div
        role="tablist"
        aria-label="Account access"
        className="inline-grid grid-cols-2 p-1 rounded-full bg-light-surface-container border border-light-outline-variant w-full sm:w-96"
      >
        {AUTH_TABS.map((tab) => {
          const isActive = pathname === tab.href;

          return (
            <Link
              key={tab.href}
              href={tab.href}
              role="tab"
              aria-selected={isActive}
              className={`rounded-full py-2 px-4 text-center font-label text-sm leading-5 tracking-[0.25px] font-semibold transition-colors duration-[180ms] ${
                isActive
                  ? "bg-light-surface-container-lowest text-light-on-surface"
                  : "text-light-on-surface-variant hover:text-light-on-surface"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
