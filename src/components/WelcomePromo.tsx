"use client";

export default function WelcomePromo() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-gutter-lg md:px-page-margin pb-12 md:pb-section">
      <div className="relative rounded-lg bg-surface-container-high border border-dashed border-outline px-5 py-5 sm:px-gutter-xl sm:py-gutter-lg flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 sm:gap-gutter-md">
        {/* Ticket stub notches */}
        <div
          className="hidden lg:block absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-surface border-r border-outline"
          aria-hidden="true"
        />
        <div
          className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-surface border-l border-outline"
          aria-hidden="true"
        />

        <div className="flex items-start sm:items-center gap-3 sm:gap-gutter-md lg:pl-gutter-sm">
          {/* Luggage tag eyelet */}
          <span
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-lowest border border-outline-variant text-primary shrink-0"
            aria-hidden="true"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
              <path d="M13 5v2" />
              <path d="M13 17v2" />
              <path d="M13 11v2" />
            </svg>
          </span>
          <div className="flex flex-col gap-1">
            <p className="font-headline text-title-lg sm:text-headline-sm text-on-surface">
              First time here? Get 25% off your first order.
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              Consider it our welcome.
            </p>
          </div>
        </div>

        <div className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-gutter-md lg:pr-gutter-sm shrink-0">
          <span className="font-script text-script-md text-primary hidden sm:inline">
            from our counter to yours
          </span>
          <a
            href="#brews"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant px-5 py-2.5 font-label text-label-lg hover:border-primary hover:text-primary transition-colors duration-180 ease-out"
          >
            Apply Welcome 25%
          </a>
        </div>
      </div>
    </section>
  );
}
