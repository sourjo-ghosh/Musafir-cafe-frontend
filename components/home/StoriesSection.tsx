import { StoriesWallClient } from "@/components/home/StoriesWallClient";
import { INITIAL_STORIES } from "@/data/homepage";

/**
 * Stories From Our Tables section (Server Component).
 * Renders the centered editorial heading and hydrates the interactive guest wall.
 */
export function StoriesSection() {
  return (
    <section
      id="stories"
      className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pb-section"
    >
      <div className="text-center max-w-xl mx-auto mb-gutter-xl flex flex-col gap-2">
        <span className="font-label text-xs font-semibold text-light-primary uppercase tracking-wider">
          Guest Wall
        </span>
        <h2 className="font-headline text-[26px] leading-8 tracking-[-0.15px] md:text-4xl md:leading-[44px] md:tracking-[-0.25px] font-semibold text-light-on-surface text-balance">
          Stories from our tables
        </h2>
      </div>

      <StoriesWallClient initialStories={INITIAL_STORIES} />
    </section>
  );
}
