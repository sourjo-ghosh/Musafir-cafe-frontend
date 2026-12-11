const GUEST_STORIES = [
  {
    table: "Table: Lisbon",
    dotClass: "bg-primary",
    quote: "“Missed my train, found my favorite cafe.”",
    author: "Ahmed Hossain",
  },
  {
    table: "Table: Kyoto",
    dotClass: "bg-tertiary",
    quote: "“Wrote three postcards here while the afternoon rain cleared.”",
    author: "Jahin Hasan Chowdhury",
  },
  {
    table: "Table: Tangier",
    dotClass: "bg-secondary",
    quote: "“The window seat feels like an old friend’s kitchen.”",
    author: "Saleheen Serat",
  },
] as const;

export default function GuestStories() {
  return (
    <section
      id="stories"
      className="max-w-7xl mx-auto px-4 sm:px-gutter-lg md:px-page-margin pb-12 md:pb-section"
    >
      <div className="text-center max-w-xl mx-auto mb-6 sm:mb-gutter-xl flex flex-col gap-2">
        <span className="font-label text-label-md text-primary uppercase tracking-wider">
          Guest Wall
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
          Stories from our tables
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-gutter-lg items-stretch mb-6 sm:mb-gutter-xl">
        {GUEST_STORIES.map((story) => (
          <article
            key={story.table}
            className="flex flex-col justify-between h-full rounded-lg bg-surface-container-low border border-outline-variant p-5 sm:p-gutter-lg gap-5 sm:gap-gutter-lg"
          >
            <div className="flex items-start justify-between gap-2">
              <span
                className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${story.dotClass}`}
                aria-hidden="true"
              />
              <span className="font-label text-label-sm text-on-surface-variant">
                {story.table}
              </span>
            </div>
            <blockquote className="font-script text-script-lg text-on-surface text-pretty">
              {story.quote}
            </blockquote>
            <footer className="font-body text-body-sm text-on-surface-variant pt-3 border-t border-outline-variant">
              {story.author}
            </footer>
          </article>
        ))}
      </div>

      {/* Soft invitation */}
      <div className="flex flex-col sm:flex-row items-center justify-center text-center gap-3 sm:gap-gutter-md pt-2">
        <p className="font-body text-body-sm sm:text-body-md text-on-surface-variant">
          Passing through? Leave a note on our wall.
        </p>
        <a
          href="#visit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-outline bg-transparent text-on-surface px-6 py-2.5 font-label text-label-lg transition-colors duration-180 ease-out hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Share Your Story
        </a>
      </div>
    </section>
  );
}
