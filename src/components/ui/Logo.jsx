import Image from "next/image";
import { siteData } from "@/data/siteData";

/** Wordmark (or image logo when `siteData.logoSrc` is set). */
export default function Logo({ className = "" }) {
  return (
    <a
      href="#top"
      aria-label={`${siteData.studioName}, back to top`}
      className={`inline-flex items-center gap-2.5 ${className}`}
    >
      {siteData.logoSrc ? (
        <Image
          src={siteData.logoSrc}
          alt={siteData.studioName}
          width={140}
          height={40}
          className="h-9 w-auto"
        />
      ) : (
        <>
          <svg
            aria-hidden="true"
            viewBox="0 0 32 32"
            className="h-7 w-7 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          >
            <path d="M3 22a13 13 0 0 1 26 0" />
            <path d="M8 22a8 8 0 0 1 16 0" />
            <path d="M3 27h26" />
          </svg>
          <span className="whitespace-nowrap font-display text-xl font-medium sm:text-2xl leading-none tracking-[0.04em]">
            {siteData.studioName}
          </span>
        </>
      )}
    </a>
  );
}
