import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import DraftNote from "@/components/ui/DraftNote";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { trainers } from "@/data/trainers";

const offsets = ["", "md:mt-16", "md:mt-6"];

function Portrait({ trainer }) {
  if (trainer.image) {
    return (
      <Image
        src={trainer.image}
        alt={`Portrait of ${trainer.name}`}
        fill
        sizes="(min-width: 768px) 30vw, 100vw"
        className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`Portrait of ${trainer.name} to be added`}
      className="absolute inset-0 flex flex-col items-center justify-center bg-sand transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
    >
      <span
        aria-hidden="true"
        className="font-display text-[8rem] italic leading-none text-forest/20"
      >
        {trainer.name.charAt(0)}
      </span>
      <span className="eyebrow mt-2 text-charcoal/60">
        Portrait to be added
      </span>
    </div>
  );
}

export default function Trainers() {
  return (
    <section id="trainers" className="section-pad bg-white">
      <div className="container-site">
        <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Meet the Trainers"
            lines={["Guidance That", "Moves You Forward."]}
          />
          <DraftNote className="max-w-xs">
            Placeholder profiles. Trainer details to be confirmed.
          </DraftNote>
        </div>

        <ul className="grid gap-12 md:grid-cols-3 md:gap-8">
          {trainers.map((trainer, index) => (
            <li key={trainer.id} className={offsets[index % offsets.length]}>
              <Reveal delay={index * 0.12}>
                <article className="group">
                  <div className="relative aspect-[3/4] overflow-hidden bg-sand">
                    <Portrait trainer={trainer} />
                    <div className="absolute inset-0 flex translate-y-4 flex-col justify-end bg-gradient-to-t from-forest/95 via-forest/60 to-transparent p-6 opacity-0 transition-all duration-500 ease-out-expo group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:none)]:hidden">
                      <p className="text-sm leading-relaxed text-ivory">
                        {trainer.bio}
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-h3 text-forest">{trainer.name}</h3>
                      <p className="eyebrow mt-2 text-clay">
                        {trainer.specialization}
                      </p>
                      {trainer.experience ? (
                        <p className="mt-2 text-sm text-charcoal/70">
                          {trainer.experience} experience
                        </p>
                      ) : null}
                    </div>
                    {trainer.social ? (
                      <a
                        href={trainer.social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${trainer.name} on ${trainer.social.label}`}
                        className="flex h-11 w-11 shrink-0 items-center justify-center border border-forest/30 text-forest transition-colors hover:bg-forest hover:text-ivory"
                      >
                        <ArrowUpRight
                          size={18}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </a>
                    ) : null}
                  </div>
                  <p className="mt-4 text-charcoal/75 [@media(hover:hover)]:hidden">
                    {trainer.bio}
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
