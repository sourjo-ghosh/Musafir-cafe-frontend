import Image from "next/image";
import { AddToOrderButton } from "./AddToCartBtn";

const SIGNATURE_BREWS = [
  {
    name: "Ethiopian Sunrise",
    price: 6.50,
    description: "Bright and floral, like the first morning in a new city.",
    image: "/images/coffee-ethiopian-sunrise.jpg",
    alt: "Ethiopian Sunrise pour-over coffee steaming in morning light",
    badge: "Traveler's Pick",
  },
  {
    name: "Colombian Midnight",
    price: 6.00,
    description: "Deep cocoa and toasted walnut, steady as a late-night train.",
    image: "/images/coffee-colombian-midnight.jpg",
    alt: "Colombian Midnight dark roast in a ceramic mug",
    badge: null,
  },
  {
    name: "Kyoto Slow Pour",
    price: 6.00,
    description: "Clean, silken, and unhurried, like rain on quiet cedar.",
    image: "/images/coffee-kyoto-slow-pour.jpg",
    alt: "Kyoto Slow Pour coffee in a ribbed glass carafe",
    badge: null,
  },
  {
    name: "Istanbul Cardamom",
    price: 6.00,
    description:
      "Warm spice and velvety espresso, made for lingering by the window.",
    image: "/images/coffee-istanbul-cardamom.jpg",
    alt: "Istanbul Cardamom coffee resting on a soft sand linen napkin",
    badge: null,
  },
] as const;

export default function SignatureBrews() {
  return (
    <section
      id="brews"
      className="max-w-7xl mx-auto px-4 sm:px-gutter-lg md:px-page-margin pb-12 md:pb-section"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-gutter-md mb-6 sm:mb-gutter-xl">
        <div className="flex flex-col gap-2 max-w-xl">
          <span className="font-label text-label-md text-primary uppercase tracking-wider">
            On the bar today
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Signature brews from afar
          </h2>
        </div>
        <p className="font-body text-body-sm sm:text-body-md text-on-surface-variant max-w-md text-pretty">
          Small-batch roasts named for the places that inspired them, brewed slow
          for wherever you are headed next.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-gutter-lg items-stretch">
        {SIGNATURE_BREWS.map((brew) => (
          <article
            key={brew.name}
            className="relative flex flex-col h-full rounded-lg bg-surface-container-lowest border border-outline-variant overflow-hidden transition-transform duration-180 ease-out hover:-translate-y-0.5"
          >
            {brew.badge && (
              <div className="absolute top-3 left-3 z-10">
                <span
                  role="status"
                  className="inline-flex items-center gap-1.5 rounded-sm bg-secondary-container text-on-surface border border-outline-variant px-3 py-1 font-label text-label-md"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                  <span>{brew.badge}</span>
                </span>
              </div>
            )}

            <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-container">
              <Image
                src={brew.image}
                alt={brew.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>

            <div className="p-4 sm:p-5 flex flex-col justify-between gap-4 sm:gap-gutter-md flex-1">
              <div className="flex flex-col gap-2">
                <header className="flex items-start justify-between gap-2">
                  <h3 className="font-headline text-title-lg text-on-surface">
                    {brew.name}
                  </h3>
                  <span className="font-body text-title-md text-primary tabular-nums shrink-0">
                    {brew.price}
                  </span>
                </header>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  {brew.description}
                </p>
              </div>

              <AddToOrderButton name={brew.name} price={brew.price} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
