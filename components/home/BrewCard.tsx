import Image from "next/image";
import { AddToOrderButton } from "@/components/home/AddToOrderButton";
import type { ProductItem } from "@/data/homepage";

/**
 * Elevated coffee product card (Server Component).
 * Displays luggage-tag "Traveler's Pick" badge when featured, 4:3 photography,
 * sensory tasting description, and an interactive AddToOrderButton leaf.
 */
export function BrewCard({ brew }: { brew: ProductItem }) {
  return (
    <article className="relative flex flex-col h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden transition-transform duration-[180ms] ease-out hover:-translate-y-0.5">
      {brew.isTravelersPick && (
        <div className="absolute top-3 left-3 z-10">
          <span
            role="status"
            className="inline-flex items-center gap-1.5 rounded-sm bg-light-secondary-container text-light-on-surface border border-light-outline-variant px-3 py-1 font-label text-xs font-semibold tracking-[0.5px]"
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-light-primary"
              aria-hidden="true"
            />
            <span>Traveler&apos;s Pick</span>
          </span>
        </div>
      )}

      <div className="relative aspect-[4/3] w-full overflow-hidden bg-light-surface-container">
        <Image
          src={brew.imageUrl}
          alt={brew.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover"
        />
      </div>

      <div className="p-5 flex flex-col justify-between gap-gutter-md flex-1">
        <div className="flex flex-col gap-2">
          <header className="flex items-center justify-between gap-2">
            <h3 className="font-headline text-xl font-semibold leading-7 text-light-on-surface">
              {brew.name}
            </h3>
            <span className="font-body text-base font-semibold text-light-primary tabular-nums shrink-0">
              ${brew.price.toFixed(2)}
            </span>
          </header>
          <p className="font-body text-sm text-light-on-surface-variant text-pretty">
            {brew.description}
          </p>
        </div>

        <AddToOrderButton
          itemName={brew.cartLabel ?? brew.name}
          price={brew.price}
          label="Add to Order"
          className="w-full rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant py-2 font-label text-xs font-semibold tracking-[0.5px] hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary transition-colors duration-[180ms]"
        />
      </div>
    </article>
  );
}
