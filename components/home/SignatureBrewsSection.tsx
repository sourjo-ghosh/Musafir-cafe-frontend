import { BrewCard } from "@/components/home/BrewCard";
import { SIGNATURE_BREWS } from "@/data/homepage";

/**
 * Signature Brews section (Server Component).
 * Showcases four small-batch coffee origins in a responsive 4-column grid.
 */
export function SignatureBrewsSection() {
  return (
    <section
      id="brews"
      className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pb-section"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
        <div className="flex flex-col gap-2 max-w-xl">
          <span className="font-label text-xs font-semibold text-light-primary uppercase tracking-wider">
            On the bar today
          </span>
          <h2 className="font-headline text-[26px] leading-8 tracking-[-0.15px] md:text-4xl md:leading-[44px] md:tracking-[-0.25px] font-semibold text-light-on-surface text-balance">
            Signature brews from afar
          </h2>
        </div>

        <p className="font-body text-base text-light-on-surface-variant max-w-md text-pretty">
          Small-batch roasts named for the places that inspired them, brewed
          slow for wherever you are headed next.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
        {SIGNATURE_BREWS.map((brew) => (
          <BrewCard key={brew.id} brew={brew} />
        ))}
      </div>
    </section>
  );
}
