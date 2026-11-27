import { Check } from "lucide-react";
import DraftNote from "@/components/ui/DraftNote";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { memberships } from "@/data/memberships";
import MembershipCta from "./MembershipCta";

function Detail({ label, value, fallback }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-t border-line py-3 text-sm">
      <dt className="eyebrow opacity-70">{label}</dt>
      <dd className={value ? "" : "opacity-70"}>{value || fallback}</dd>
    </div>
  );
}

export default function Membership() {
  return (
    <section id="membership" className="section-pad bg-sand/45">
      <div className="container-site">
        <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Membership & Packages"
            lines={["Find Your", "Rhythm."]}
          />
          <DraftNote className="max-w-xs">
            Prices, sessions and benefits to be confirmed by the studio.
          </DraftNote>
        </div>

        <ul className="grid items-stretch gap-6 lg:grid-cols-3">
          {memberships.map((plan, index) => (
            <li key={plan.id}>
              <Reveal delay={index * 0.12} className="h-full">
                <article
                  className={`group relative flex h-full flex-col p-8 transition-all duration-500 ease-out-expo hover:-translate-y-2 sm:p-10 ${
                    plan.recommended
                      ? "on-dark bg-forest text-ivory"
                      : "border border-line bg-white hover:border-forest/40 hover:shadow-[0_24px_48px_-28px_rgba(24,61,50,0.35)]"
                  }`}
                >
                  {plan.recommended ? (
                    <span className="eyebrow absolute right-8 top-0 -translate-y-1/2 bg-terracotta px-3 py-1.5 text-charcoal">
                      Recommended
                    </span>
                  ) : null}
                  <p className="eyebrow text-clay">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3
                    className={`text-h3 mt-4 ${plan.recommended ? "text-ivory" : "text-forest"}`}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={`mt-2 ${plan.recommended ? "text-ivory/80" : "text-charcoal/75"}`}
                  >
                    {plan.blurb}
                  </p>

                  <p className="mt-8 font-display text-5xl">
                    {plan.price || (
                      <span className="text-3xl italic opacity-60">
                        Price to be confirmed
                      </span>
                    )}
                  </p>

                  <dl className="mt-8">
                    <Detail
                      label="Sessions"
                      value={plan.sessions}
                      fallback="To be confirmed"
                    />
                    <Detail
                      label="Validity"
                      value={plan.validity}
                      fallback="To be confirmed"
                    />
                  </dl>

                  <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6">
                    {plan.benefits.map((benefit, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: static placeholder list
                      <li key={i} className="flex gap-3 opacity-80">
                        <Check
                          aria-hidden="true"
                          size={18}
                          strokeWidth={1.5}
                          className="mt-1 shrink-0 text-clay"
                        />
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  <MembershipCta plan={plan} />
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
