import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import DraftNote from "@/components/ui/DraftNote";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { classes } from "@/data/classes";

/** Grid placement per class (by index). Content lives in data/classes.js. */
const layout = [
  { wrap: "lg:col-span-7", ratio: "aspect-[4/3]" },
  { wrap: "lg:col-span-5 lg:mt-28", ratio: "aspect-[4/5]" },
  { wrap: "lg:col-span-4", ratio: "aspect-[3/4]" },
  { wrap: "lg:col-span-4 lg:mt-20", ratio: "aspect-[3/4]" },
  { wrap: "lg:col-span-4 lg:mt-8", ratio: "aspect-[3/4]" },
  {
    wrap: "lg:col-span-8 lg:col-start-3",
    ratio: "aspect-[16/10] lg:aspect-[16/9]",
  },
];

export default function Classes() {
  return (
    <section id="classes" className="section-pad bg-white">
      <div className="container-site">
        <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Our Classes"
            lines={["Movement for", "every body."]}
          />
          <div className="max-w-sm">
            <Reveal as="p" className="text-charcoal/75">
              From mindful floor work to coached strength, find the session that
              fits your week and your goals.
            </Reveal>
            <DraftNote className="mt-5">
              Sample class list. Availability to be confirmed by the studio.
            </DraftNote>
          </div>
        </div>

        <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-16">
          {classes.map((cls, index) => (
            <li
              key={cls.id}
              className={`${layout[index].wrap} ${index === 5 ? "sm:col-span-2" : ""}`}
            >
              <Reveal delay={(index % 3) * 0.1}>
                <a href="#schedule" className="group block">
                  <div
                    className={`relative overflow-hidden bg-sand ${layout[index].ratio}`}
                  >
                    <Image
                      src={cls.image}
                      alt={cls.alt}
                      fill
                      sizes="(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.06]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-forest/0 transition-colors duration-500 group-hover:bg-forest/15"
                    />
                    <span className="eyebrow absolute left-4 top-4 bg-ivory px-3 py-1.5 text-forest">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="mt-5 flex items-start justify-between gap-6">
                    <div>
                      <h3 className="text-h3 text-forest transition-colors duration-300 group-hover:text-clay">
                        {cls.name}
                      </h3>
                      <p className="mt-2 max-w-md text-charcoal/75">
                        {cls.description}
                      </p>
                      <p className="eyebrow mt-4 text-charcoal/60">
                        {cls.duration} &nbsp;/&nbsp; {cls.level}
                      </p>
                    </div>
                    <span className="eyebrow mt-2 hidden shrink-0 items-center gap-2 text-forest sm:flex">
                      Discover Class
                      <ArrowUpRight
                        aria-hidden="true"
                        size={16}
                        strokeWidth={1.5}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                  <span className="eyebrow mt-4 inline-flex items-center gap-2 text-forest sm:hidden">
                    Discover Class
                    <ArrowUpRight
                      aria-hidden="true"
                      size={16}
                      strokeWidth={1.5}
                    />
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
