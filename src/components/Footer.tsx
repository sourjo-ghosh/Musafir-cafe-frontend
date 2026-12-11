"use client";

export default function Footer() {
  return (
    <footer className="bg-surface-container-low border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg md:px-page-margin py-8 sm:py-gutter-xl flex flex-col gap-6 sm:gap-gutter-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 sm:gap-gutter-lg">
          {/* Brand */}
          <div className="flex flex-col gap-2">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <svg
                className="w-5 h-5 text-primary"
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
              <span className="font-headline text-headline-sm text-on-surface">
                Musafir Cafe
              </span>
            </a>
            <p className="font-body text-body-sm text-on-surface-variant">
              Slow coffee, warm corners, and open tables.
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-gutter-lg">
            <a
              href="#brews"
              className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors duration-180 ease-out"
            >
              Menu
            </a>
            <a
              href="#brews"
              className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors duration-180 ease-out"
            >
              Coffee
            </a>
            <a
              href="#handcrafted"
              className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors duration-180 ease-out"
            >
              Handcrafted
            </a>
            <a
              href="#stories"
              className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors duration-180 ease-out"
            >
              Stories
            </a>
            <a
              href="#visit"
              className="font-body text-body-sm text-on-surface-variant hover:text-primary transition-colors duration-180 ease-out"
            >
              Visit Us
            </a>
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href="#top"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full border border-outline-variant bg-surface-container-lowest inline-flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-colors duration-180 ease-out"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="#top"
              aria-label="Journal Newsletter"
              className="w-9 h-9 rounded-full border border-outline-variant bg-surface-container-lowest inline-flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-colors duration-180 ease-out"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
          </div>
        </div>

        <div className="pt-gutter-md border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-3 sm:gap-gutter-md">
          <p className="font-body text-body-sm text-on-surface-variant">
            Baridhara DOHS, Lane-9 • Open daily for dine-in &amp; pickup
          </p>
          <p className="font-script text-script-lg text-primary">
            Safe travels, musafir.
          </p>
        </div>
      </div>
    </footer>
  );
}
