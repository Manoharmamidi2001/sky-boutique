/**
 * Membership options. No prices, session counts, validity periods or
 * benefits have been confirmed, so every value is a placeholder.
 *
 * Set `recommended: true` on ONE option only after the studio confirms
 * which package it wants to promote.
 */
const benefitPlaceholder = "Included benefit to be confirmed";

export const memberships = [
  {
    id: "first-experience",
    name: "First Experience",
    blurb: "A relaxed introduction to the studio.",
    price: "",
    sessions: "",
    validity: "",
    benefits: [benefitPlaceholder, benefitPlaceholder, benefitPlaceholder],
    cta: "Enquire about this",
    recommended: false,
  },
  {
    id: "class-pack",
    name: "Class Pack",
    blurb: "Flexible sessions to use around your week.",
    price: "",
    sessions: "",
    validity: "",
    benefits: [benefitPlaceholder, benefitPlaceholder, benefitPlaceholder],
    cta: "Enquire about this",
    recommended: false,
  },
  {
    id: "monthly",
    name: "Monthly Membership",
    blurb: "A steady rhythm with the full studio community.",
    price: "",
    sessions: "",
    validity: "",
    benefits: [benefitPlaceholder, benefitPlaceholder, benefitPlaceholder],
    cta: "Enquire about this",
    recommended: false,
  },
];
