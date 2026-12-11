import Image from "next/image";

export default function AboutPhilosophy() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-gutter-lg md:px-page-margin pb-12 md:pb-section">
      <div className="rounded-xl bg-surface-container border border-outline-variant overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="relative lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[400px]">
          <Image
            src="/images/about-interior.jpg"
            alt="Warm interior of Musafir Cafe with wooden tables, a vintage map on the wall, and golden sunlight"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="lg:col-span-6 p-6 sm:p-gutter-xl md:p-14 flex flex-col justify-center gap-4 sm:gap-gutter-lg">
          <span className="font-label text-label-md text-primary uppercase tracking-wider">
            Our Philosophy
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            A quiet pause between places
          </h2>
          <p className="font-body text-body-sm sm:text-body-md text-on-surface-variant max-w-prose text-pretty">
            “Musafir” means traveler. We opened this corner cafe for people who
            are always on the move—whether you just stepped off a morning train
            or are simply wandering a few blocks from home. Here, there is no
            rush to clear your cup, and every wooden table is named after a city
            that taught us how to slow down.
          </p>
          <div className="pt-1 sm:pt-2 flex items-center gap-3">
            <span className="w-8 border-t border-primary shrink-0" aria-hidden="true" />
            <p className="font-script text-script-lg text-primary">
              Pick a table. Pick a destination.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
