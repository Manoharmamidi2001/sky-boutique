import { siteData } from "@/data/siteData";

/** Renders live links when a URL is set, otherwise clearly inactive placeholders. */
export default function SocialLinks({ className = "" }) {
  return (
    <ul className={`flex flex-wrap items-center gap-x-6 gap-y-1 ${className}`}>
      {siteData.socials.map(({ id, label, url }) => (
        <li key={id}>
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow group relative inline-block py-3"
            >
              {label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-2.5 h-px origin-left scale-x-0 bg-current transition-transform duration-500 ease-out-expo group-hover:scale-x-100"
              />
            </a>
          ) : (
            <span
              title={`${label} link to be added`}
              className="eyebrow inline-block py-3 opacity-50"
            >
              {label}
              <span className="sr-only"> link to be added</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
