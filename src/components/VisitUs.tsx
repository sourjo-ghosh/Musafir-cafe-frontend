export default function VisitUs() {
  return (
    <section
      id="visit"
      className="max-w-7xl mx-auto px-4 sm:px-gutter-lg md:px-page-margin pb-12 md:pb-section"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-xl items-center">
        <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-gutter-lg">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-tertiary uppercase tracking-wider">
              Find our corner
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Visit us
            </h2>
          </div>

          <div className="flex flex-col gap-4 sm:gap-gutter-md py-4 sm:py-gutter-md border-y border-outline-variant">
            <div className="flex items-start gap-3">
              <svg
                className="w-5 h-5 text-primary mt-0.5 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <div>
                <p className="font-body text-title-md text-on-surface">
                  Kurmitola, Baridhara DOHS, Lane-9 Dhaka-1229
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Two blocks south of Central Station
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <svg
                className="w-5 h-5 text-primary mt-0.5 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <div>
                <p className="font-body text-title-md text-on-surface">
                  Opening Hours
                </p>
                <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                  Mon – Fri: 7:00 AM – 7:00 PM
                </p>
                <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                  Sat – Sun: 8:00 AM – 8:00 PM
                </p>
              </div>
            </div>
          </div>

          <div>
            <a
              href="#visit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-tertiary text-on-tertiary px-6 py-3 font-label text-label-lg transition-colors duration-180 ease-out hover:bg-tertiary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary"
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
                <circle cx="12" cy="12" r="10" />
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
              </svg>
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        {/* Simple Editorial Map Placeholder */}
        <div className="lg:col-span-7">
          <div className="relative rounded-xl bg-surface-container-high border border-outline-variant p-4 sm:p-gutter-lg min-h-[260px] sm:min-h-[340px] flex items-center justify-center overflow-hidden">
            {/* Minimalist architectural street grid SVG */}
            <svg
              className="absolute inset-0 w-full h-full text-outline-variant"
              viewBox="0 0 600 340"
              preserveAspectRatio="xMidYMid slice"
              fill="none"
              aria-hidden="true"
            >
              <path d="M0 90 H600 M0 190 H600 M0 275 H600" stroke="currentColor" strokeWidth="1.5" />
              <path d="M120 0 V340 M280 0 V340 M450 0 V340" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M120 190 L280 90 L450 190"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <rect x="140" y="110" width="120" height="60" rx="6" fill="currentColor" fillOpacity="0.18" />
              <rect x="300" y="210" width="130" height="48" rx="6" fill="currentColor" fillOpacity="0.18" />
            </svg>

            {/* Cafe Pin Card */}
            <div className="relative z-10 flex flex-col items-center gap-2 max-w-full">
              <div className="rounded-lg bg-surface-container-lowest border border-outline-variant px-4 py-2.5 sm:px-5 sm:py-3 flex items-center gap-3 shadow-sm max-w-full">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary text-on-primary shrink-0">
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
                    <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
                    <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
                    <line x1="6" y1="2" x2="6" y2="4" />
                    <line x1="10" y1="2" x2="10" y2="4" />
                    <line x1="14" y1="2" x2="14" y2="4" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="font-headline text-title-md text-on-surface truncate">
                    Musafir Cafe
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant truncate">
                    Lane - 9, Baridhara DOHS
                  </p>
                </div>
              </div>
              <span className="font-label text-label-sm text-on-surface-variant bg-surface/90 px-3 py-1 rounded-full border border-outline-variant text-center">
                20 min walk from Banani Lake Park
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
