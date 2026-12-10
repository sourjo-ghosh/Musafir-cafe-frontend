"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LuMenu, LuShoppingBag, LuX } from "react-icons/lu";
import { useOrder } from "@/components/providers/OrderProvider";

const NAV_LINKS = [
  { href: "/#brews", label: "Menu" },
  { href: "/#brews", label: "Coffee" },
  { href: "/#handcrafted", label: "Handcrafted" },
  { href: "/#stories", label: "Stories" },
  { href: "/#visit", label: "Visit Us" },
] as const;

/**
 * Sticky top navigation bar.
 * Uses the favicon logo asset, design-system warm cream tokens,
 * and connects directly to the shared OrderProvider bag drawer.
 */
export function Navbar() {
  const { totalItems, openDrawer } = useOrder();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        {/* Brand Logo (uses app/favicon.ico served at /favicon.ico) */}
        <Link
          href="/#top"
          className="inline-flex items-center gap-2.5 group rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
        >
          <Image
            src="/favicon.ico"
            alt="Musafir Cafe logo"
            width={24}
            height={24}
            unoptimized
            className="h-6 w-6 object-contain transition-transform duration-[180ms] group-hover:scale-105"
          />
          <span className="font-headline text-[22px] font-medium leading-[30px] text-light-on-surface tracking-tight">
            Musafir Cafe
          </span>
        </Link>

        {/* Center Navigation Links (Desktop) */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-gutter-xl"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-label text-sm font-semibold tracking-[0.25px] text-light-on-surface-variant hover:text-light-primary transition-colors duration-[180ms]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions: Shopping Bag, Order Now CTA, and Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open order bag (${totalItems} ${totalItems === 1 ? "item" : "items"})`}
            className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant transition-colors duration-[180ms] ease-out hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <LuShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
            {totalItems > 0 && (
              <span
                aria-hidden="true"
                className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-light-primary text-light-on-primary font-label text-[11px] font-medium leading-4 tabular-nums"
              >
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={openDrawer}
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-label text-sm font-semibold tracking-[0.25px] transition-colors duration-[180ms] ease-out hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            Order Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex md:hidden items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant transition-colors duration-[180ms] hover:bg-light-surface-container"
          >
            {mobileOpen ? (
              <LuX className="w-5 h-5" aria-hidden="true" />
            ) : (
              <LuMenu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-light-outline-variant bg-light-surface px-gutter-lg pb-5 pt-3">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-md px-3 py-2.5 font-label text-sm font-semibold text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openDrawer();
            }}
            className="mt-3 sm:hidden w-full rounded-full bg-light-primary text-light-on-primary py-3 font-label text-sm font-semibold hover:bg-light-primary-container transition-colors"
          >
            Order Now
          </button>
        </div>
      )}
    </header>
  );
}
