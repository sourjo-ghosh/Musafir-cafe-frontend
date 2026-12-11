import Image from "next/image";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-gutter-lg md:px-page-margin pt-4 sm:pt-gutter-lg pb-8 sm:pb-gutter-xl">
      <div className="relative rounded-xl overflow-hidden bg-inverse-surface min-h-[440px] sm:min-h-[520px] md:min-h-[600px] flex items-end md:items-center">
        <Image
          src="/images/hero-cafe.jpg"
          alt="Cozy sunlit cafe window seat with a steaming ceramic cup of coffee and a travel notebook nearby"
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover"
        />

        {/* Warm editorial scrim for crisp contrast on left */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-inverse-surface/90 via-inverse-surface/65 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-inverse-surface/85 via-inverse-surface/35 to-transparent md:hidden"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-2xl p-6 sm:p-gutter-xl md:p-16 flex flex-col gap-4 sm:gap-gutter-lg">
          <h1 className="font-display text-display-lg-mobile sm:text-display-md md:text-display-lg text-inverse-on-surface text-balance">
            Every traveler needs a good stop.
          </h1>

          <p className="font-body text-body-md sm:text-body-lg text-surface-container-highest max-w-prose text-pretty">
            Slow coffee, warm corners, and stories from people passing through.
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-gutter-md pt-gutter-xs">
            <a
              href="#brews"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg transition-colors duration-180 ease-out hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverse-on-surface"
            >
              Order Now
            </a>

            <a
              href="#brews"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-surface-container-highest bg-inverse-surface/40 text-inverse-on-surface px-6 py-3 font-label text-label-lg transition-colors duration-180 ease-out hover:bg-inverse-surface/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverse-on-surface"
            >
              Explore Menu
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
