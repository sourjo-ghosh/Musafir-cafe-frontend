import type { ReactNode } from "react";

interface CraftItem {
  title: string;
  usage: string;
  description: string;
  illustration: ReactNode;
}

const CAFE_CRAFTS: CraftItem[] = [
  {
    title: "Hand-Thrown Stoneware Mugs",
    usage: "Serving Vessels",
    description:
      "Every pour-over and espresso is served in speckled clay mugs thrown by local potters to keep your cup warm.",
    illustration: (
      <svg
        className="w-20 h-20 sm:w-24 sm:h-24 text-primary"
        viewBox="0 0 96 96"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M24 34h36v28a14 14 0 0 1-14 14H38a14 14 0 0 1-14-14V34Z" fill="currentColor" fillOpacity="0.08" />
        <path d="M60 40h6a8 8 0 0 1 0 16h-6" />
        <path d="M20 76h44" />
        <path d="M34 20c0 4 4 5 4 9" />
        <path d="M44 18c0 4 4 5 4 9" />
      </svg>
    ),
  },
  {
    title: "Oiled Mango-Wood Trays",
    usage: "Tableware",
    description:
      "Hand-carved wooden boards and coasters carry your morning brew and pastry straight to your window seat.",
    illustration: (
      <svg
        className="w-20 h-20 sm:w-24 sm:h-24 text-secondary"
        viewBox="0 0 96 96"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="14" y="48" width="68" height="16" rx="6" fill="currentColor" fillOpacity="0.08" />
        <path d="M22 48c3-4 6-6 10-6h32c4 0 7 2 10 6" />
        <circle cx="38" cy="36" r="8" />
        <circle cx="58" cy="38" r="6" />
        <path d="M22 70h52" strokeDasharray="3 4" />
      </svg>
    ),
  },
  {
    title: "Woven Linen & Brass Spoons",
    usage: "Table Textiles",
    description:
      "Soft-washed oatmeal linen napkins and hammered brass spoons rest beside every seat for an unhurried pause.",
    illustration: (
      <svg
        className="w-20 h-20 sm:w-24 sm:h-24 text-tertiary"
        viewBox="0 0 96 96"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="20" y="24" width="44" height="48" rx="4" fill="currentColor" fillOpacity="0.08" />
        <path d="M28 36h28M28 46h28M28 56h18" />
        <ellipse cx="70" cy="34" rx="6" ry="9" fill="currentColor" fillOpacity="0.12" />
        <path d="M70 43v29" />
      </svg>
    ),
  },
  {
    title: "Artisanal Clay Drippers",
    usage: "Brew Bar",
    description:
      "Small-batch ribbed ceramic drippers sit on our brew bar each morning, shaping the clean pour of every origin.",
    illustration: (
      <svg
        className="w-20 h-20 sm:w-24 sm:h-24 text-primary"
        viewBox="0 0 96 96"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M24 24h48L56 46H40L24 24Z" fill="currentColor" fillOpacity="0.08" />
        <path d="M34 46h28" />
        <path d="M36 46l-4 28h32l-4-28" />
        <path d="M48 54v6" />
        <circle cx="48" cy="66" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
];

export default function HandcraftedCorner() {
  return (
    <section
      id="handcrafted"
      className="bg-surface-container-low border-y border-outline-variant py-12 md:py-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg md:px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-gutter-md mb-6 sm:mb-gutter-xl">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="font-label text-label-md text-tertiary uppercase tracking-wider">
              In daily use at our cafe
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Crafted for every table
            </h2>
          </div>
          <p className="font-body text-body-sm sm:text-body-md text-on-surface-variant max-w-md text-pretty">
            Made by local potters, woodworkers, and weavers — every cup you hold
            and tray you rest at is handcrafted for life inside our cafe.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-gutter-lg items-stretch">
          {CAFE_CRAFTS.map((craft) => (
            <article
              key={craft.title}
              className="flex flex-col h-full rounded-lg bg-surface-container-lowest border border-outline-variant overflow-hidden"
            >
              <div className="aspect-[16/10] sm:aspect-[4/3] w-full bg-surface-container-high/70 border-b border-outline-variant flex items-center justify-center p-5 sm:p-gutter-lg">
                {craft.illustration}
              </div>

              <div className="p-4 sm:p-5 flex flex-col justify-between gap-4 sm:gap-gutter-md flex-1">
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-headline text-title-lg text-on-surface">
                    {craft.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {craft.description}
                  </p>
                </div>

                <footer className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-outline-variant">
                  <span className="font-label text-label-sm text-tertiary uppercase tracking-wider">
                    {craft.usage}
                  </span>
                  <span className="font-script text-script-md text-primary">
                    at our counter
                  </span>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
