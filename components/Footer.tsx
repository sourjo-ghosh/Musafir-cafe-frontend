import Image from "next/image";
import Link from "next/link";
import { LuInstagram, LuMail } from "react-icons/lu";
import { CAFE_VISIT_INFO } from "@/data/homepage";

const FOOTER_LINKS = [
  { href: "/#brews", label: "Menu" },
  { href: "/#brews", label: "Coffee" },
  { href: "/#handcrafted", label: "Handcrafted" },
  { href: "/#stories", label: "Stories" },
  { href: "/#visit", label: "Visit Us" },
] as const;

/**
 * Editorial footer (Server Component) featuring brand identity,
 * quick section anchors, social icon buttons, and handwritten sign-off.
 */
export function Footer() {
  return (
    <footer className="bg-light-surface-container-low border-t border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          {/* Brand Summary */}
          <div className="flex flex-col gap-2">
            <Link href="/#top" className="inline-flex items-center gap-2.5">
              <Image
                src="/favicon.ico"
                alt="Musafir Cafe logo"
                width={20}
                height={20}
                unoptimized
                className="w-5 h-5 object-contain"
              />
              <span className="font-headline text-[22px] font-medium leading-[30px] text-light-on-surface">
                Musafir Cafe
              </span>
            </Link>
            <p className="font-body text-sm text-light-on-surface-variant">
              Slow coffee, warm corners, and open tables.
            </p>
          </div>

          {/* Quick Links */}
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-gutter-lg"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-[180ms]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href="#top"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-lowest inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-primary hover:border-light-primary transition-colors duration-[180ms]"
            >
              <LuInstagram className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#top"
              aria-label="Journal Newsletter"
              className="w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-lowest inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-primary hover:border-light-primary transition-colors duration-[180ms]"
            >
              <LuMail className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright / Address & Script Sign-off */}
        <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <p className="font-body text-sm text-light-on-surface-variant">
            {CAFE_VISIT_INFO.shortAddress} • Open daily for dine-in &amp; pickup
          </p>
          <p className="font-script text-[26px] font-medium leading-8 text-light-primary">
            Safe travels, musafir.
          </p>
        </div>
      </div>
    </footer>
  );
}
