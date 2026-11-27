"use client";

import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { useEffect } from "react";
import { getGsap } from "@/lib/gsap";
import { scrollToId, setLenis } from "@/lib/scroll";

/** Smooth scrolling (Lenis) wired to GSAP ScrollTrigger, plus in-page anchors. */
function useSmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const { gsap, ScrollTrigger } = getGsap();

    let lenis = null;
    let tick = null;
    if (!reduced) {
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      const link = event.target.closest?.('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href").slice(1);
      if (hash === "main") return;
      const id = hash || "top";
      if (id !== "top" && !document.getElementById(id)) return;
      event.preventDefault();
      scrollToId(id);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);
}

export default function Providers({ children }) {
  useSmoothScroll();
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
