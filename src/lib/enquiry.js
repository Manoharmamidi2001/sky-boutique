export const ENQUIRY_PREFILL_EVENT = "enquiry:prefill";

/** Pre-fills the enquiry form (e.g. from a "Book Class" button). */
export function prefillEnquiry(detail) {
  window.dispatchEvent(new CustomEvent(ENQUIRY_PREFILL_EVENT, { detail }));
}
