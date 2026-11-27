"use client";

import { motion } from "framer-motion";
import { EASE, VIEWPORT } from "@/lib/animations";

/** Headline whose lines slide up out of a mask, one after another. */
export default function LineReveal({
  lines,
  as: Tag = "h2",
  className,
  delay = 0,
  stagger = 0.12,
}) {
  return (
    <Tag className={className}>
      {lines.map((line, index) => (
        <span
          key={line}
          className="-mb-[0.14em] block overflow-hidden pb-[0.14em]"
        >
          <motion.span
            className="block"
            initial={{ y: "110%" }}
            whileInView={{ y: 0 }}
            viewport={VIEWPORT}
            transition={{
              duration: 1,
              delay: delay + index * stagger,
              ease: EASE,
            }}
          >
            {line}
          </motion.span>{" "}
        </span>
      ))}
    </Tag>
  );
}
