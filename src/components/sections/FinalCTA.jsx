import Button from "@/components/ui/Button";
import LineReveal from "@/components/ui/LineReveal";
import ParallaxImage from "@/components/ui/ParallaxImage";
import Reveal from "@/components/ui/Reveal";

export default function FinalCTA() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-forest text-ivory">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <ParallaxImage
          src="/images/studio/sunset-meditation.jpg"
          alt=""
          sizes="100vw"
          amount={8}
          className="h-full w-full"
          imageClassName="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-forest/70" />
      </div>

      <div className="container-site section-pad flex flex-col items-center text-center">
        <Reveal as="p" y={12} className="eyebrow mb-6 text-sand">
          Begin
        </Reveal>
        <LineReveal
          lines={["Your Next Chapter", "Starts Here."]}
          className="text-display max-w-4xl"
        />
        <Reveal
          as="p"
          delay={0.3}
          className="mt-8 max-w-xl text-lg text-ivory/85 sm:text-xl"
        >
          Make space for movement, strength, and a healthier relationship with
          fitness.
        </Reveal>
        <Reveal delay={0.45} className="mt-10 w-full sm:w-auto">
          <Button
            href="#contact"
            variant="light"
            magnetic
            className="w-full sm:w-auto"
          >
            Book Your First Session
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
