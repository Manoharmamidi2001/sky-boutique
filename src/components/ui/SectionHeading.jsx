import LineReveal from "./LineReveal";
import Reveal from "./Reveal";

/** Eyebrow + masked headline + optional description. */
export default function SectionHeading({
  eyebrow,
  lines,
  description,
  tone = "light",
  align = "left",
  className = "",
}) {
  const dark = tone === "dark";
  return (
    <div
      className={`${align === "center" ? "mx-auto text-center" : ""} ${className}`}
    >
      <Reveal
        as="p"
        y={12}
        className={`eyebrow mb-5 ${dark ? "text-terracotta" : "text-clay"}`}
      >
        {eyebrow}
      </Reveal>
      <LineReveal
        lines={lines}
        className={`text-h2 ${dark ? "text-ivory" : "text-forest"}`}
      />
      {description ? (
        <Reveal
          as="p"
          delay={0.25}
          className={`mt-6 max-w-xl text-lg ${align === "center" ? "mx-auto" : ""} ${dark ? "text-ivory/80" : "text-charcoal/75"}`}
        >
          {description}
        </Reveal>
      ) : null}
    </div>
  );
}
