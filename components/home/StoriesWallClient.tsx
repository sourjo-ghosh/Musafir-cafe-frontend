"use client";

import { useEffect, useState, type FormEvent } from "react";
import { LuX } from "react-icons/lu";
import type { GuestStory } from "@/data/homepage";

/**
 * Interactive Guest Wall & "Share Your Story" modal (Client Component).
 * Receives server-provided initial stories and allows visitors to pin new
 * Caveat handwritten notes directly onto the wall.
 */
export function StoriesWallClient({
  initialStories,
}: {
  initialStories: GuestStory[];
}) {
  const [stories, setStories] = useState<GuestStory[]>(initialStories);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [city, setCity] = useState("");

  // Allow dismissing the story modal with Escape
  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isModalOpen]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedQuote = quote.trim();
    const trimmedAuthor = author.trim();
    const trimmedCity = city.trim();
    if (!trimmedQuote || !trimmedAuthor || !trimmedCity) return;

    const newStory: GuestStory = {
      id: `story-${Date.now()}`,
      tableLabel: "Just pinned",
      quote: trimmedQuote,
      author: trimmedAuthor,
      city: trimmedCity,
      accentColorClass: "bg-light-primary",
    };

    setStories((prev) => [newStory, ...prev]);
    setQuote("");
    setAuthor("");
    setCity("");
    setIsModalOpen(false);
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch mb-gutter-xl">
        {stories.map((story) => (
          <article
            key={story.id}
            className="flex flex-col justify-between h-full rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-lg gap-gutter-lg"
          >
            <div className="flex items-start justify-between gap-2">
              <span
                className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${story.accentColorClass}`}
                aria-hidden="true"
              />
              <span className="font-label text-[11px] font-medium tracking-[0.5px] text-light-on-surface-variant">
                {story.tableLabel}
              </span>
            </div>

            <blockquote className="font-script text-[26px] font-medium leading-8 text-light-on-surface text-pretty">
              “{story.quote}”
            </blockquote>

            <footer className="font-body text-sm text-light-on-surface-variant pt-3 border-t border-light-outline-variant">
              {story.author} — {story.city}
            </footer>
          </article>
        ))}
      </div>

      {/* Soft invitation CTA */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-gutter-md pt-2">
        <p className="font-body text-base text-light-on-surface-variant">
          Passing through? Leave a note on our wall.
        </p>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-light-outline bg-transparent text-light-on-surface px-6 py-2.5 font-label text-sm font-semibold tracking-[0.25px] transition-colors duration-[180ms] ease-out hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          Share Your Story
        </button>
      </div>

      {/* Interactive Share Your Story Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-lg"
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-modal-title"
        >
          <div
            onClick={() => setIsModalOpen(false)}
            className="absolute inset-0 bg-light-scrim/40 backdrop-blur-[1px]"
          />

          <div className="relative z-10 w-full max-w-md rounded-xl bg-light-surface border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-md shadow-xl">
            <div className="flex items-center justify-between">
              <h3
                id="story-modal-title"
                className="font-headline text-[28px] font-medium leading-9 text-light-on-surface"
              >
                Leave a note on our wall
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close story form"
                className="w-8 h-8 rounded-full border border-light-outline-variant inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container transition-colors"
              >
                <LuX className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-light-on-surface-variant">
                  Your note
                </span>
                <textarea
                  rows={3}
                  required
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder="Warm espresso before the morning train..."
                  className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-sm p-3 focus:border-light-primary focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold text-light-on-surface-variant">
                    First name
                  </span>
                  <input
                    type="text"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Samira"
                    className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-sm p-2.5 focus:border-light-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold text-light-on-surface-variant">
                    City
                  </span>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Amman"
                    className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-sm p-2.5 focus:border-light-primary focus:outline-none"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="rounded-full bg-light-primary text-light-on-primary py-3 font-label text-sm font-semibold hover:bg-light-primary-container transition-colors duration-[180ms]"
              >
                Pin Note to Wall
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
