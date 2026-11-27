import ParallaxImage from "@/components/ui/ParallaxImage";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const pillars = [
  { title: "Personal", text: "Coaching that responds to you, not a script." },
  { title: "Intentional", text: "Every movement has a purpose and a cue." },
  {
    title: "Together",
    text: "Train alongside people who keep you coming back.",
  },
];

export default function StudioIntro() {
  return (
    <section id="studio" className="section-pad relative overflow-hidden">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5 lg:pr-8">
          <SectionHeading
            eyebrow="The Studio"
            lines={["Fitness,", "Designed", "Around You."]}
          />
          <Reveal
            as="p"
            delay={0.2}
            className="mt-8 max-w-md text-xl leading-relaxed text-charcoal/80"
          >
            More than a place to work out. A space to move with intention, build
            confidence, and become part of a community.
          </Reveal>
          <Reveal as="p" delay={0.3} className="mt-5 max-w-md text-charcoal/70">
            We keep sessions small and the atmosphere calm, so you get real
            guidance, room to focus and the encouragement to return.
          </Reveal>

          <dl className="mt-12 border-t border-line">
            {pillars.map((pillar, index) => (
              <Reveal
                key={pillar.title}
                delay={0.1 * index}
                className="grid grid-cols-[7.5rem_1fr] items-baseline gap-4 border-b border-line py-5"
              >
                <dt className="eyebrow text-clay">{pillar.title}</dt>
                <dd className="text-charcoal/75">{pillar.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <div className="relative lg:col-span-7 lg:col-start-6">
          <Reveal y={40}>
            <ParallaxImage
              src="/images/studio/studio-pilates.jpg"
              alt="Two women on mats working through floor exercises in a bright brick-walled studio"
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="aspect-[4/5] w-full sm:aspect-[5/6]"
              imageClassName="object-cover object-[35%_center]"
            />
          </Reveal>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 -left-2 select-none font-display text-[clamp(4rem,2rem+9vw,9rem)] italic leading-none text-sand mix-blend-multiply sm:-left-8 lg:-left-24"
          >
            Move
          </span>
          <div
            aria-hidden="true"
            className="absolute -right-3 -top-3 -z-10 h-2/3 w-2/3 bg-sand sm:-right-6 sm:-top-6"
          />
        </div>
      </div>
    </section>
  );
}
