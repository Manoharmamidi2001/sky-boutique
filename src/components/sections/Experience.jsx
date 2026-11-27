import ParallaxImage from "@/components/ui/ParallaxImage";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteData } from "@/data/siteData";

export default function Experience() {
  return (
    <section id="experience" className="section-pad overflow-hidden">
      <div className="container-site grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal y={40}>
              <ParallaxImage
                src="/images/studio/community-loft.jpg"
                alt="A small group exercising with light weights in a loft-style studio"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-[4/5] w-full"
                imageClassName="object-cover object-[40%_center]"
              />
            </Reveal>
            <Reveal
              delay={0.2}
              y={30}
              className="absolute -bottom-8 right-3 hidden w-1/2 border-8 border-ivory sm:block lg:-right-12"
            >
              <ParallaxImage
                src="/images/studio/community-stretch.jpg"
                alt="Members stretching together on colourful mats"
                sizes="(min-width: 1024px) 20vw, 50vw"
                amount={5}
                className="aspect-[4/3] w-full"
              />
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading
            eyebrow="The Studio Experience"
            lines={["Small Details.", "Big Difference."]}
          />
          <ol className="mt-14 border-t border-forest/25">
            {siteData.experience.map((item, index) => (
              <Reveal
                as="li"
                key={item.title}
                delay={0.05}
                className="group grid grid-cols-[3.5rem_1fr] gap-4 border-b border-forest/25 py-8 sm:grid-cols-[5rem_1fr] sm:py-10"
              >
                <span className="font-display text-4xl italic text-clay transition-transform duration-500 ease-out-expo group-hover:translate-x-1 sm:text-5xl">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-h3 text-forest">{item.title}</h3>
                  <p className="mt-3 max-w-md text-charcoal/75">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
