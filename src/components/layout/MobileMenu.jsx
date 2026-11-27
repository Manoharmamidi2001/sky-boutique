"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import SocialLinks from "@/components/ui/SocialLinks";
import { siteData } from "@/data/siteData";
import { EASE } from "@/lib/animations";
import { scrollToId } from "@/lib/scroll";

export default function MobileMenu({ active, onClose }) {
  // Close first so the page unlocks, then scroll to the section.
  const go = (event, id) => {
    event.preventDefault();
    onClose();
    window.setTimeout(() => scrollToId(id), 450);
  };

  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.7, ease: EASE }}
      className="on-dark fixed inset-0 z-40 overflow-y-auto bg-forest text-ivory"
    >
      <div className="container-site flex min-h-full flex-col justify-between pb-10 pt-28">
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {siteData.nav.map((item, index) => (
              <li
                key={item.id}
                className="overflow-hidden border-b border-ivory/15"
              >
                <motion.a
                  href={`#${item.id}`}
                  onClick={(event) => go(event, item.id)}
                  aria-current={active === item.id ? "true" : undefined}
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "100%" }}
                  transition={{
                    duration: 0.7,
                    delay: 0.15 + index * 0.05,
                    ease: EASE,
                  }}
                  className="flex min-h-14 items-center justify-between py-2.5 font-display text-[clamp(1.75rem,1.2rem+3vw,2.5rem)] leading-none"
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`eyebrow text-terracotta ${active === item.id ? "opacity-100" : "opacity-0"}`}
                  >
                    ●
                  </span>
                </motion.a>
              </li>
            ))}
          </ul>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: EASE }}
          className="mt-10 flex flex-col gap-6"
        >
          <Button
            href="#schedule"
            variant="light"
            onClick={(event) => go(event, "schedule")}
            className="w-full"
          >
            Book a Class
          </Button>
          <SocialLinks />
        </motion.div>
      </div>
    </motion.div>
  );
}
