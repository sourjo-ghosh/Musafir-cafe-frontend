import Image from "next/image";
import { ABOUT_CONTENT } from "@/data/homepage";

/**
 * About the Cafe editorial split section (Server Component).
 * Pairs sunlit interior photography with Musafir Cafe's travel philosophy.
 */
export function AboutSection() {
  return (
    <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pb-section">
      <div className="rounded-xl bg-light-surface-container border border-light-outline-variant overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
        <div className="lg:col-span-6 relative h-full min-h-[340px]">
          <Image
            src={ABOUT_CONTENT.imageUrl}
            alt={ABOUT_CONTENT.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="lg:col-span-6 p-gutter-xl md:p-14 flex flex-col gap-gutter-lg">
          <span className="font-label text-xs font-semibold text-light-primary uppercase tracking-wider">
            {ABOUT_CONTENT.eyebrow}
          </span>
          <h2 className="font-headline text-[26px] leading-8 tracking-[-0.15px] md:text-4xl md:leading-[44px] md:tracking-[-0.25px] font-semibold text-light-on-surface text-balance">
            {ABOUT_CONTENT.heading}
          </h2>
          <p className="font-body text-base text-light-on-surface-variant max-w-prose text-pretty">
            {ABOUT_CONTENT.body}
          </p>
          <div className="pt-2 flex items-center gap-3">
            <span
              className="w-8 border-t border-light-primary"
              aria-hidden="true"
            />
            <p className="font-script text-[26px] font-medium leading-8 text-light-primary">
              {ABOUT_CONTENT.signOff}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
