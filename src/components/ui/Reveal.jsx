"use client";

import { motion } from "framer-motion";
import { EASE, VIEWPORT } from "@/lib/animations";

/** Fades and slides content in once when it scrolls into view. */
export default function Reveal({
  children,
  as = "div",
  delay = 0,
  y = 28,
  className,
  ...rest
}) {
  const Component = motion[as] ?? motion.div;
  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  );
}
