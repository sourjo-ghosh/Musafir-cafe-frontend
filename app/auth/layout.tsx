import Image from "next/image";
import Link from "next/link";
import { LuArrowLeft } from "react-icons/lu";
import { AuthTabSwitcher } from "@/components/auth/AuthTabSwitcher";

const AUTH_PANEL_IMAGE = "/images/auth-musafir-interior.jpg";

/**
 * Shared editorial auth layout matching login_register/code.html:
 * minimal auth header, split atmosphere + form card, and quiet footer sign-off.
 */
export default function AuthLayout({ children }: LayoutProps<"/auth">) {
  return (
    <div className="min-h-screen flex flex-col justify-between">
      {/* Minimal Auth Header (no app nav) */}
      <header className="max-w-6xl w-full mx-auto px-gutter-lg md:px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-light-on-surface-variant hover:text-light-primary transition-colors duration-[180ms] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm"
        >
          <LuArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span className="font-label text-sm leading-5 tracking-[0.25px] font-semibold">
            Back to Musafir Cafe
          </span>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-2.5 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm"
        >
          <svg
            className="w-5 h-5 text-light-primary transition-transform duration-[180ms] group-hover:rotate-45"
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
          <span className="font-headline text-[22px] leading-[30px] font-medium text-light-on-surface">
            Musafir Cafe
          </span>
        </Link>
      </header>

      {/* Centered Auth Split Card */}
      <main className="flex-1 flex items-center justify-center px-gutter-lg md:px-page-margin py-gutter-lg">
        <div className="w-full max-w-5xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Editorial Atmosphere Panel */}
          <div className="lg:col-span-5 relative min-h-[320px] lg:min-h-[620px] bg-light-inverse-surface flex flex-col justify-between p-gutter-xl">
            <Image
              src={AUTH_PANEL_IMAGE}
              alt="Warm sunlit interior of Musafir Cafe with wooden tables and a vintage wall map"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-light-inverse-surface/95 via-light-inverse-surface/55 to-light-inverse-surface/35"
              aria-hidden="true"
            />

            {/* Top luggage-tag badge */}
            <div className="relative z-10">
              <span
                role="status"
                className="inline-flex items-center gap-1.5 rounded-sm bg-light-secondary-container text-light-on-surface border border-light-outline-variant px-3 py-1 font-label text-xs leading-4 tracking-[0.5px] font-semibold"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full bg-light-primary"
                  aria-hidden="true"
                />
                <span>Traveler&apos;s Pass</span>
              </span>
            </div>

            {/* Bottom atmospheric copy */}
            <div className="relative z-10 flex flex-col gap-gutter-md">
              <h1 className="font-display text-[26px] leading-[32px] tracking-[-0.15px] md:text-[36px] md:leading-[44px] md:tracking-[-0.25px] font-semibold text-light-inverse-on-surface text-balance">
                Your corner table is always waiting.
              </h1>
              <p className="font-body text-sm leading-5 tracking-[0.25px] text-light-surface-container-highest text-pretty">
                Save your favorite single-origin brews, reorder ahead before
                your train, and keep a record of every stop.
              </p>
              <div className="pt-gutter-xs flex items-center gap-3">
                <span
                  className="w-6 border-t border-light-inverse-primary"
                  aria-hidden="true"
                />
                <p className="font-script text-[26px] leading-8 font-medium text-light-inverse-primary">
                  Pick a table. Pick a destination.
                </p>
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-gutter-xl md:p-12 flex flex-col justify-center gap-gutter-lg">
            <AuthTabSwitcher />
            {children}
          </div>
        </div>
      </main>

      {/* Quiet Footer Sign-off */}
      <footer className="max-w-6xl w-full mx-auto px-gutter-lg md:px-page-margin py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-2 text-center">
        <p className="font-body text-sm leading-5 tracking-[0.25px] text-light-on-surface-variant">
          418 Elmwood Corner • Slow coffee, warm corners
        </p>
        <p className="font-script text-[26px] leading-8 font-medium text-light-primary">
          Safe travels, musafir.
        </p>
      </footer>
    </div>
  );
}
