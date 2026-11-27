import { siteData } from "@/data/siteData";

/** Small notice shown only while `siteData.showDraftNotices` is true. */
export default function DraftNote({
  children,
  tone = "light",
  className = "",
}) {
  if (!siteData.showDraftNotices) return null;
  return (
    <p
      className={`eyebrow border-l-2 pl-3 ${tone === "dark" ? "border-terracotta text-ivory/75" : "border-terracotta text-charcoal/65"} ${className}`}
    >
      {children}
    </p>
  );
}
