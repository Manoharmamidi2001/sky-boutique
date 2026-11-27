"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import ParallaxImage from "@/components/ui/ParallaxImage";
import { EASE } from "@/lib/animations";

const lines = ["Move Better.", "Feel Stronger.", "Live Fully."];

export default function Hero() {
  return (
    <section
      id="top"
      className="on-dark relative isolate flex min-h-svh overflow-hidden bg-forest text-ivory"
    >
      <motion.div
        initial={{ clipPath: "inset(7% 7% 7% 7%)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 1.6, ease: EASE }}
        className="absolute inset-0 -z-10"
      >
        <ParallaxImage
          src="/images/hero/hero.jpg"
          alt="A woman stretching on a mat in a bright, sunlit boutique fitness studio"
          sizes="100vw"
          priority
          amount={6}
          className="h-full w-full"
          imageClassName="object-cover object-[58%_center] sm:object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/45 to-forest/20 lg:bg-gradient-to-r lg:from-forest/85 lg:via-forest/35 lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-forest/55 via-transparent to-transparent"
        />
      </motion.div>

      <div className="container-site relative flex w-full flex-col justify-end pb-24 pt-36 sm:pb-28 lg:pb-32">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
          className="eyebrow mb-6 text-sand"
        >
          A different kind of fitness experience
        </motion.p>

        <h1 className="text-display max-w-4xl">
          {lines.map((line, index) => (
            <span
              key={line}
              className="-mb-[0.12em] block overflow-hidden pb-[0.12em]"
            >
              <motion.span
                className={`block ${index === 1 ? "italic" : ""}`}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 1.1,
                  delay: 0.7 + index * 0.13,
                  ease: EASE,
                }}
              >
                {line}
              </motion.span>{" "}
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.25, ease: EASE }}
          className="mt-8 max-w-lg text-lg text-ivory/90 sm:text-xl"
        >
          Discover a more personal approach to fitness, where expert guidance,
          intentional movement, and community come together.
        </motion.p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          {[
            {
              href: "#classes",
              label: "Explore Our Classes",
              variant: "light",
            },
            {
              href: "#contact",
              label: "Book Your First Session",
              variant: "outlineLight",
            },
          ].map((cta, index) => (
            <motion.div
              key={cta.href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 1.45 + index * 0.12,
                ease: EASE,
              }}
              className="[&>div]:w-full sm:[&>div]:w-auto"
            >
              <Button
                href={cta.href}
                variant={cta.variant}
                magnetic
                className="w-full sm:w-auto"
              >
                {cta.label}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.a
        href="#studio"
        aria-label="Scroll to the studio section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.1 }}
        className="absolute bottom-7 right-5 hidden flex-col items-center gap-3 sm:flex lg:right-12"
      >
        <span className="eyebrow [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative block h-14 w-px overflow-hidden bg-ivory/30">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-ivory"
            animate={{ y: ["-100%", "200%"] }}
            transition={{
              duration: 1.8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        </span>
      </motion.a>
    </section>
  );
}
