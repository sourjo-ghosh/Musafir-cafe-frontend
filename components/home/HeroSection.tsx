import Image from "next/image";
import Link from "next/link";
import { OrderTriggerButton } from "@/components/home/OrderTriggerButton";
import { HERO_CONTENT } from "@/data/homepage";

/**
 * Hero Banner (Server Component).
 * Renders the full-bleed cafe window photograph with warm espresso gradient scrims,
 * editorial Lora display headline, and primary/secondary CTAs.
 */
export function HeroSection() {
  return (
    <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pt-gutter-lg pb-gutter-xl">
      <div className="relative rounded-xl overflow-hidden bg-light-inverse-surface min-h-[540px] md:min-h-[600px] flex items-end md:items-center">
        <Image
          src={HERO_CONTENT.imageUrl}
          alt={HERO_CONTENT.imageAlt}
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover"
        />

        {/* Warm editorial gradient scrims for crisp text contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-light-inverse-surface/90 via-light-inverse-surface/65 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-light-inverse-surface/75 via-transparent to-transparent md:hidden"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-2xl p-gutter-xl md:p-16 flex flex-col gap-gutter-lg">
          <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.25px] md:text-[56px] md:leading-[64px] md:tracking-[-0.5px] font-semibold text-light-inverse-on-surface text-balance">
            {HERO_CONTENT.headline}
          </h1>

          <p className="font-body text-lg leading-7 text-light-surface-container-highest max-w-prose text-pretty">
            {HERO_CONTENT.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <OrderTriggerButton
              label="Order Now"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-label text-sm font-semibold tracking-[0.25px] transition-colors duration-[180ms] ease-out hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-inverse-on-surface"
            />

            <Link
              href="#brews"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-light-surface-container-highest bg-light-inverse-surface/40 text-light-inverse-on-surface px-6 py-3 font-label text-sm font-semibold tracking-[0.25px] transition-colors duration-[180ms] ease-out hover:bg-light-inverse-surface/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-inverse-on-surface"
            >
              Explore Menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
