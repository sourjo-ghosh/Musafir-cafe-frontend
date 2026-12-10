import { LuTicket } from "react-icons/lu";
import { PromoClaimButton } from "@/components/home/PromoClaimButton";

/**
 * First-order welcome banner styled as a vintage luggage tag / ticket stub (Server Component).
 * Interactive claim button is isolated into PromoClaimButton.
 */
export function PromoStrip() {
  return (
    <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pb-section">
      <div className="relative rounded-lg bg-light-surface-container-high border border-dashed border-light-outline px-gutter-xl py-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md">
        {/* Left & right circular ticket-stub notches */}
        <div
          className="hidden md:block absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-light-surface border-r border-light-outline"
          aria-hidden="true"
        />
        <div
          className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-light-surface border-l border-light-outline"
          aria-hidden="true"
        />

        <div className="flex items-center gap-gutter-md md:pl-gutter-sm">
          {/* Luggage tag eyelet */}
          <span
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary shrink-0"
            aria-hidden="true"
          >
            <LuTicket className="w-4 h-4" />
          </span>

          <div className="flex flex-col gap-1">
            <p className="font-headline text-[22px] font-medium leading-[30px] text-light-on-surface">
              First time here? Get 25% off your first order.
            </p>
            <p className="font-body text-sm text-light-on-surface-variant">
              Consider it our welcome.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-gutter-md md:pr-gutter-sm shrink-0">
          <span className="font-script text-xl font-medium leading-[26px] text-light-primary hidden sm:inline">
            from our counter to yours
          </span>
          <PromoClaimButton />
        </div>
      </div>
    </section>
  );
}
