"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";

/**
 * Image with a subtle scroll parallax (GSAP ScrollTrigger) and an optional
 * hover zoom (CSS). The wrapper clips the oversized inner layer.
 */
export default function ParallaxImage({
  src,
  alt,
  sizes,
  priority = false,
  amount = 7,
  zoom = false,
  className = "",
  imageClassName = "object-cover",
}) {
  const wrapperRef = useRef(null);
  const layerRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const layer = layerRef.current;
    if (!wrapper || !layer) return;

    const { gsap } = getGsap();
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        layer,
        { yPercent: -amount },
        {
          yPercent: amount,
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });
    return () => media.revert();
  }, [amount]);

  return (
    <div ref={wrapperRef} className={`relative overflow-hidden ${className}`}>
      <div
        ref={layerRef}
        className="absolute inset-x-0 will-change-transform"
        style={{ top: `-${amount + 2}%`, bottom: `-${amount + 2}%` }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`${imageClassName} ${zoom ? "transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105" : ""}`}
        />
      </div>
    </div>
  );
}
