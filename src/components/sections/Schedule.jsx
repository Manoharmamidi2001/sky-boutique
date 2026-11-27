"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import Button from "@/components/ui/Button";
import DraftNote from "@/components/ui/DraftNote";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { days, getSessionsForDay } from "@/data/schedule";
import { EASE } from "@/lib/animations";
import { prefillEnquiry } from "@/lib/enquiry";

export default function Schedule() {
  const [dayId, setDayId] = useState(days[0].id);
  const tabRefs = useRef([]);
  const sessions = getSessionsForDay(dayId);
  const activeDay = days.find((day) => day.id === dayId);

  const onKeyDown = (event, index) => {
    const last = days.length - 1;
    let next = null;
    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    setDayId(days[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="schedule" className="section-pad">
      <div className="container-site">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Weekly Schedule"
            lines={["Find a time", "that suits you."]}
          />
          <DraftNote className="max-w-xs">
            Sample timetable. Class times and trainers to be confirmed.
          </DraftNote>
        </div>

        <Reveal>
          <div
            role="tablist"
            aria-label="Day of the week"
            className="grid grid-cols-7 border-y border-forest/25"
          >
            {days.map((day, index) => {
              const selected = day.id === dayId;
              return (
                <button
                  key={day.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${day.id}`}
                  aria-selected={selected}
                  aria-controls="schedule-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setDayId(day.id)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className={`relative min-h-14 py-4 text-[0.6875rem] font-medium uppercase tracking-[0.12em] transition-colors duration-300 sm:text-xs sm:tracking-[0.2em] ${
                    selected
                      ? "text-forest"
                      : "text-charcoal/60 hover:text-forest"
                  }`}
                >
                  <span className="sm:hidden">{day.short}</span>
                  <span className="hidden sm:inline">{day.full}</span>
                  {selected ? (
                    <motion.span
                      layoutId="schedule-tab"
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-forest"
                      transition={{ duration: 0.5, ease: EASE }}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div
          role="tabpanel"
          id="schedule-panel"
          aria-labelledby={`tab-${dayId}`}
          className="min-h-[22rem]"
        >
          <AnimatePresence mode="wait">
            <motion.ul
              key={dayId}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: EASE }}
              aria-label={`${activeDay.full} classes`}
            >
              {sessions.length === 0 ? (
                <li className="py-12 text-charcoal/70">
                  No classes scheduled for {activeDay.full}.
                </li>
              ) : (
                sessions.map((session) => (
                  <li
                    key={session.id}
                    className="group grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-3 border-b border-line py-6 transition-colors duration-300 hover:bg-white lg:grid-cols-[7rem_1.5fr_1.2fr_6rem_9rem_auto] lg:px-4"
                  >
                    <p className="font-display text-3xl text-forest">
                      {session.time}
                    </p>
                    <h3 className="text-h3 text-forest">{session.className}</h3>
                    <p className="col-span-2 text-charcoal/75 lg:col-span-1">
                      <span className="eyebrow mr-2 text-clay lg:hidden">
                        With
                      </span>
                      {session.trainerName}
                    </p>
                    <p className="text-sm text-charcoal/75">
                      {session.duration}
                    </p>
                    <p className="text-sm text-charcoal/75">{session.level}</p>
                    <div className="col-span-2 lg:col-span-1">
                      <Button
                        href="#contact"
                        variant="outline"
                        className="w-full !min-h-11 !px-5 !py-2.5 !text-[0.6875rem] lg:w-auto"
                        aria-label={`Book ${session.className}, ${activeDay.full} at ${session.time}`}
                        onClick={() =>
                          prefillEnquiry({
                            className: session.className,
                            message: `I'd like to book ${session.className} on ${activeDay.full} at ${session.time}.`,
                          })
                        }
                      >
                        Book Class
                      </Button>
                    </div>
                  </li>
                ))
              )}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
