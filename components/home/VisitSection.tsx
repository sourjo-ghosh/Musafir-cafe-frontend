import { LuClock, LuCoffee, LuCompass, LuMapPin } from "react-icons/lu";
import { CAFE_VISIT_INFO } from "@/data/homepage";

/**
 * Visit Us section (Server Component).
 * Combines location details, opening hours, olive tertiary directions CTA,
 * and a minimalist architectural street-grid illustration with cafe pin card.
 */
export function VisitSection() {
  return (
    <section
      id="visit"
      className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pb-section"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Address, Hours & Directions CTA */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-2">
            <span className="font-label text-xs font-semibold text-light-tertiary uppercase tracking-wider">
              Find our corner
            </span>
            <h2 className="font-headline text-[26px] leading-8 tracking-[-0.15px] md:text-4xl md:leading-[44px] md:tracking-[-0.25px] font-semibold text-light-on-surface">
              Visit us
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-md py-gutter-md border-y border-light-outline-variant">
            <div className="flex items-start gap-3">
              <LuMapPin
                className="w-5 h-5 text-light-primary mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="font-body text-base font-semibold text-light-on-surface">
                  {CAFE_VISIT_INFO.address}
                </p>
                <p className="font-body text-sm text-light-on-surface-variant">
                  {CAFE_VISIT_INFO.landmark}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <LuClock
                className="w-5 h-5 text-light-primary mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="font-body text-base font-semibold text-light-on-surface">
                  Opening Hours
                </p>
                {CAFE_VISIT_INFO.hours.map((line) => (
                  <p
                    key={line}
                    className="font-body text-sm text-light-on-surface-variant tabular-nums"
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div>
            <a
              href="#visit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-light-tertiary text-light-on-tertiary px-6 py-3 font-label text-sm font-semibold tracking-[0.25px] transition-colors duration-[180ms] ease-out hover:bg-light-tertiary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-tertiary"
            >
              <LuCompass className="w-4 h-4" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        {/* Minimalist Editorial Map Card */}
        <div className="lg:col-span-7">
          <div className="relative rounded-xl bg-light-surface-container-high border border-light-outline-variant p-gutter-lg min-h-[340px] flex items-center justify-center overflow-hidden">
            {/* Architectural street grid SVG */}
            <svg
              className="absolute inset-0 w-full h-full text-light-outline-variant"
              viewBox="0 0 600 340"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M0 90 H600 M0 190 H600 M0 275 H600"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M120 0 V340 M280 0 V340 M450 0 V340"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M120 190 L280 90 L450 190"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <rect
                x="140"
                y="110"
                width="120"
                height="60"
                rx="6"
                fill="currentColor"
                fillOpacity="0.18"
              />
              <rect
                x="300"
                y="210"
                width="130"
                height="48"
                rx="6"
                fill="currentColor"
                fillOpacity="0.18"
              />
            </svg>

            {/* Cafe Pin Card */}
            <div className="relative z-10 flex flex-col items-center gap-2">
              <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-5 py-3 flex items-center gap-3 shadow-sm">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-primary text-light-on-primary">
                  <LuCoffee className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-headline text-base font-semibold text-light-on-surface">
                    Musafir Cafe
                  </p>
                  <p className="font-body text-sm text-light-on-surface-variant">
                    {CAFE_VISIT_INFO.shortAddress}
                  </p>
                </div>
              </div>

              <span className="font-label text-[11px] font-medium tracking-[0.5px] text-light-on-surface-variant bg-light-surface/90 px-3 py-1 rounded-full border border-light-outline-variant">
                {CAFE_VISIT_INFO.walkTimeBadge}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
