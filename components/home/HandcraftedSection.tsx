import { HandcraftedCard } from "@/components/home/HandcraftedCard";
import { HANDCRAFTED_ITEMS } from "@/data/homepage";

/**
 * Handcrafted Corner section (Server Component).
 * Grounded on a warm surface-container-low band with olive tertiary eyebrow label.
 */
export function HandcraftedSection() {
  return (
    <section
      id="handcrafted"
      className="bg-light-surface-container-low border-y border-light-outline-variant py-section"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="font-label text-xs font-semibold text-light-tertiary uppercase tracking-wider">
              From our wooden shelves
            </span>
            <h2 className="font-headline text-[26px] leading-8 tracking-[-0.15px] md:text-4xl md:leading-[44px] md:tracking-[-0.25px] font-semibold text-light-on-surface text-balance">
              Handcrafted corner
            </h2>
          </div>

          <p className="font-body text-base text-light-on-surface-variant max-w-md text-pretty">
            Small objects made by potters, bookbinders, and weavers we met along
            the way.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {HANDCRAFTED_ITEMS.map((item) => (
            <HandcraftedCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
