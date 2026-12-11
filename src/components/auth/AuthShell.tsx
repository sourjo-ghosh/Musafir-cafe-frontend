import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

interface AuthShellProps {
  activeMode: "signin" | "register";
  children: ReactNode;
}

export default function AuthShell({ activeMode, children }: AuthShellProps) {
  return (
    <div className="min-h-screen flex flex-col justify-between paper-grain overflow-x-hidden">
      {/* Minimal Auth Header (no app nav) */}
      <header className="max-w-6xl w-full mx-auto px-4 sm:px-gutter-lg md:px-page-margin pt-4 sm:pt-gutter-lg pb-3 sm:pb-gutter-md flex items-center justify-between gap-3 sm:gap-gutter-md">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 sm:gap-2 text-on-surface-variant hover:text-primary transition-colors duration-180 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm whitespace-nowrap"
        >
          <svg
            className="w-4 h-4 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          <span className="font-label text-label-md sm:text-label-lg">
            Back to Musafir Cafe
          </span>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-2 sm:gap-2.5 group shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm"
        >
          <svg
            className="w-5 h-5 text-primary transition-transform duration-180 ease-out group-hover:rotate-45 shrink-0"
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
          <span className="font-headline text-title-lg sm:text-headline-sm text-on-surface whitespace-nowrap">
            Musafir Cafe
          </span>
        </Link>
      </header>

      {/* Centered Auth Split Card */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-gutter-lg md:px-page-margin py-4 sm:py-gutter-lg">
        <div className="w-full max-w-5xl rounded-xl bg-surface-container-lowest border border-outline-variant overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Editorial Atmosphere Panel */}
          <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[320px] lg:min-h-[620px] bg-inverse-surface flex flex-col justify-between gap-6 p-6 sm:p-gutter-xl">
            <Image
              src="/images/about-interior.jpg"
              alt="Warm sunlit interior of Musafir Cafe with wooden tables and a vintage wall map"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-inverse-surface/95 via-inverse-surface/60 to-inverse-surface/35"
              aria-hidden="true"
            />

            {/* Top luggage-tag badge */}
            <div className="relative z-10">
              <span
                role="status"
                className="inline-flex items-center gap-1.5 rounded-sm bg-secondary-container text-on-surface border border-outline-variant px-3 py-1 font-label text-label-md"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full bg-primary"
                  aria-hidden="true"
                />
                <span>Traveler&apos;s Pass</span>
              </span>
            </div>

            {/* Bottom atmospheric copy */}
            <div className="relative z-10 flex flex-col gap-3 sm:gap-gutter-md">
              <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-inverse-on-surface text-balance">
                Your corner table is always waiting.
              </h1>
              <p className="font-body text-body-sm text-surface-container-highest text-pretty">
                Save your favorite single-origin brews, reorder ahead before
                your train, and keep a record of every stop.
              </p>
              <div className="pt-1 sm:pt-gutter-xs flex items-center gap-3">
                <span
                  className="w-6 border-t border-inverse-primary shrink-0"
                  aria-hidden="true"
                />
                <p className="font-script text-script-lg text-inverse-primary">
                  Pick a table. Pick a destination.
                </p>
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-5 sm:p-gutter-xl md:p-12 flex flex-col justify-center gap-5 sm:gap-gutter-lg">
            {/* Segmented Auth Route Switcher */}
            <div className="flex flex-col gap-gutter-md">
              <nav
                aria-label="Account access"
                className="inline-grid grid-cols-2 p-1 rounded-full bg-surface-container border border-outline-variant w-full sm:w-96"
              >
                <Link
                  href="/login"
                  aria-current={activeMode === "signin" ? "page" : undefined}
                  className={`text-center rounded-full py-2 px-3 sm:px-4 font-label text-label-md sm:text-label-lg transition-colors duration-180 ease-out ${
                    activeMode === "signin"
                      ? "bg-surface-container-lowest text-on-surface shadow-xs"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  aria-current={activeMode === "register" ? "page" : undefined}
                  className={`text-center rounded-full py-2 px-3 sm:px-4 font-label text-label-md sm:text-label-lg transition-colors duration-180 ease-out ${
                    activeMode === "register"
                      ? "bg-surface-container-lowest text-on-surface shadow-xs"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  Create Account
                </Link>
              </nav>
            </div>

            {children}
          </div>
        </div>
      </main>

      {/* Quiet Footer Sign-off */}
      <footer className="max-w-6xl w-full mx-auto px-4 sm:px-gutter-lg md:px-page-margin py-5 sm:py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-2 text-center">
        <p className="font-body text-body-sm text-on-surface-variant">
          Baridhara DOHS, Lane-9 • Slow coffee, warm corners
        </p>
        <p className="font-script text-script-lg text-primary">
          Safe travels, musafir.
        </p>
      </footer>
    </div>
  );
}
