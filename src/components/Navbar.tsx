"use client";

import Link from "next/link";
import { useState } from "react";
import { useOrder } from "@/context/OrderProvider";
const NAV_LINKS = [
  { href: "#brews", label: "Menu" },
  { href: "#brews", label: "Coffee" },
  { href: "#handcrafted", label: "Handcrafted" },
  { href: "#stories", label: "Stories" },
  { href: "#visit", label: "Visit Us" },
] as const;

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems, openDrawer } = useOrder();

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg md:px-page-margin h-16 sm:h-20 flex items-center justify-between gap-3 sm:gap-gutter-lg">
        {/* Logo with tiny compass mark */}
        <Link
          href="#top"
          className="inline-flex items-center gap-2 sm:gap-2.5 group shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm"
        >
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6 text-primary transition-transform duration-180 ease-out group-hover:rotate-45 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9.5" />
            <polygon
              points="12,5.5 14.2,12 12,18.5 9.8,12"
              fill="currentColor"
              fillOpacity="0.18"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <circle cx="12" cy="12" r="1.2" fill="currentColor" />
          </svg>
          <span className="font-headline text-title-lg sm:text-headline-sm text-on-surface tracking-tight whitespace-nowrap">
            Musafir Cafe
          </span>
        </Link>

        {/* Center Navigation Links (Desktop / Tablet) */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-gutter-xl">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-180 ease-out whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions: Sign In + Order Bag + Order Now + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href="/login"
            className="hidden md:inline-flex items-center justify-center rounded-full border border-outline-variant bg-surface-container-low text-on-surface px-4 py-2 font-label text-label-md hover:border-primary hover:text-primary transition-colors duration-180 ease-out whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Sign In
          </Link>

          <button
            onClick={() => { openDrawer() }}
            aria-label="Order bag (2 items)"
            className="relative inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-surface-container-low text-on-surface border border-outline-variant transition-colors duration-180 ease-out hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span
              aria-hidden="true"
              className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-primary text-on-primary font-label text-label-sm tabular-nums"
            >
              {totalItems}
            </span>
          </button>

          <a
            href="#brews"
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2.5 md:px-6 md:py-3 font-label text-label-lg transition-colors duration-180 ease-out hover:bg-primary-container whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Order Now
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-nav"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-surface-container-low text-on-surface border border-outline-variant transition-colors duration-180 ease-out hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {mobileMenuOpen ? (
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile / Tablet Navigation */}
      {mobileMenuOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile Primary"
          className="lg:hidden border-t border-outline-variant bg-surface-container-low px-4 sm:px-gutter-lg py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-md px-3 py-2.5 font-label text-label-lg text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors duration-180 ease-out"
            >
              {link.label}
            </a>
          ))}
          <div className="md:hidden pt-2 mt-1 border-t border-outline-variant flex items-center gap-2">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 inline-flex items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface px-4 py-2.5 font-label text-label-md hover:border-primary hover:text-primary transition-colors duration-180 ease-out"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 inline-flex items-center justify-center rounded-full bg-surface-container text-on-surface px-4 py-2.5 font-label text-label-md hover:text-primary transition-colors duration-180 ease-out"
            >
              Register
            </Link>
          </div>
          <a
            href="#brews"
            onClick={() => setMobileMenuOpen(false)}
            className="sm:hidden mt-2 inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-5 py-3 font-label text-label-lg hover:bg-primary-container transition-colors duration-180 ease-out"
          >
            Order Now
          </a>
        </nav>
      )}
    </header>
  );
}
