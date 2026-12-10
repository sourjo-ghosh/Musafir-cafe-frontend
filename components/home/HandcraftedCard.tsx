import Image from "next/image";
import { AddToOrderButton } from "@/components/home/AddToOrderButton";
import type { ProductItem } from "@/data/homepage";

/**
 * Handcrafted retail card (Server Component).
 * Uses square 1:1 product photography, warm hairline footer divider,
 * tabular price formatting, and an AddToOrderButton leaf.
 */
export function HandcraftedCard({ item }: { item: ProductItem }) {
  return (
    <article className="flex flex-col h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden">
      <div className="relative aspect-square w-full overflow-hidden bg-light-surface-container">
        <Image
          src={item.imageUrl}
          alt={item.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover"
        />
      </div>

      <div className="p-5 flex flex-col justify-between gap-gutter-md flex-1">
        <div className="flex flex-col gap-1.5">
          <h3 className="font-headline text-[21px] font-medium leading-7 text-light-on-surface">
            {item.name}
          </h3>
          <p className="font-body text-sm text-light-on-surface-variant text-pretty">
            {item.description}
          </p>
        </div>

        <footer className="flex items-center justify-between pt-3 border-t border-light-outline-variant">
          <span className="font-body text-base font-semibold text-light-on-surface tabular-nums">
            ${item.price.toFixed(2)}
          </span>
          <AddToOrderButton
            itemName={item.cartLabel ?? item.name}
            price={item.price}
            label="Add to Bag"
            className="rounded-full bg-light-primary text-light-on-primary px-4 py-1.5 font-label text-xs font-semibold tracking-[0.5px] hover:bg-light-primary-container transition-colors duration-[180ms]"
          />
        </footer>
      </div>
    </article>
  );
}
