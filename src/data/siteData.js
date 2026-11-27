/**
 * Central, editable business configuration.
 *
 * Every empty string ("") below is an unverified placeholder. Fill it in and
 * the website updates automatically. Nothing here has been confirmed with the
 * studio, so no real address, contact detail or opening hour is invented.
 */
export const siteData = {
  studioName: "Sky Boutique",
  tagline: "Boutique fitness & wellness studio",
  description:
    "A boutique fitness and wellness studio for small-group classes, expert-led training and mindful movement. Book your first session.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  /** Set to false before launch to hide the "sample content" notices. */
  showDraftNotices: true,

  /** Replace with a file in /public/images/logo to use an image logo. */
  logoSrc: "",

  address: "",
  phone: "",
  whatsapp: "",
  email: "",

  /** Google Maps "Embed a map" iframe src URL, and the public Maps link. */
  mapEmbedUrl: "",
  mapsUrl: "",

  hours: [
    { days: "Monday – Friday", hours: "" },
    { days: "Saturday", hours: "" },
    { days: "Sunday", hours: "" },
  ],

  socials: [
    { id: "instagram", label: "Instagram", url: "" },
    { id: "facebook", label: "Facebook", url: "" },
    { id: "youtube", label: "YouTube", url: "" },
  ],

  /** POST endpoint that receives enquiries as JSON. Set in .env.local. */
  enquiryEndpoint: process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT || "",

  nav: [
    { id: "studio", label: "Studio" },
    { id: "classes", label: "Classes" },
    { id: "experience", label: "Experience" },
    { id: "trainers", label: "Trainers" },
    { id: "schedule", label: "Schedule" },
    { id: "membership", label: "Membership" },
    { id: "contact", label: "Contact" },
  ],

  experience: [
    {
      title: "Personal Attention",
      text: "Coaching that notices you. Cues, corrections and progressions shaped around how you move.",
    },
    {
      title: "Expert-Led Sessions",
      text: "Every session is guided by a trainer who plans the work and stays present throughout.",
    },
    {
      title: "Welcoming Community",
      text: "A room where people know your name, celebrate your effort and show up with you.",
    },
    {
      title: "Intentional Training",
      text: "Purposeful sessions built around quality of movement, steady progress and recovery.",
    },
  ],
};

export const PLACEHOLDER = {
  address: "Studio address to be added",
  phone: "Phone number to be added",
  whatsapp: "WhatsApp number to be added",
  email: "Email address to be added",
  hours: "Hours to be confirmed",
};

export const digitsOnly = (value) => value.replace(/[^\d]/g, "");
