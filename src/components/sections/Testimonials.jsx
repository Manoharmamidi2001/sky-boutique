"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import DraftNote from "@/components/ui/DraftNote";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";

const controlClass =
  "flex h-12 w-12 items-center justify-center border border-forest/40 text-forest transition-colors hover:bg-forest hover:text-ivory";

export default function Testimonials() {
  const trackRef = useRef(null);

  const scrollByCard = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("li");
    const step = (card?.offsetWidth ?? track.clientWidth) + 24;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section id="stories" className="section-pad bg-white">
      <div className="container-site">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <SectionHeading
              eyebrow="Member Stories"
              lines={["Real People.", "Meaningful Progress."]}
            />
            <DraftNote className="mt-6 max-w-sm">
              Sample placeholders. Replace with genuine stories shared with
              permission.
            </DraftNote>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous story"
              className={controlClass}
            >
              <ChevronLeft size={22} strokeWidth={1.4} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next story"
              className={controlClass}
            >
              <ChevronRight size={22} strokeWidth={1.4} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <Reveal>
        <ul
          ref={trackRef}
          aria-label="Member stories"
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-[max(1.25rem,calc((100vw-90rem)/2+3.5rem))] pb-4"
        >
          {testimonials.map((story) => (
            <li
              key={story.id}
              className="w-[85%] shrink-0 snap-start sm:w-[28rem]"
            >
              <figure className="flex h-full flex-col justify-between border border-line bg-ivory p-8 sm:p-10">
                <blockquote>
                  <span
                    aria-hidden="true"
                    className="block font-display text-7xl leading-none text-terracotta"
                  >
                    &ldquo;
                  </span>
                  <p className="font-display text-2xl leading-snug text-forest sm:text-[1.75rem]">
                    {story.quote}
                  </p>
                </blockquote>
                <figcaption className="mt-10 flex items-center gap-4 border-t border-line pt-6">
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center bg-sand font-display text-xl text-forest"
                  >
                    {story.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-medium text-charcoal">
                      {story.name}
                    </span>
                    <span className="eyebrow block text-charcoal/60">
                      {story.journey}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
