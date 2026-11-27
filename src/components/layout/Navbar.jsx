"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import { siteData } from "@/data/siteData";
import { useActiveSection } from "@/hooks/useActiveSection";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import MobileMenu from "./MobileMenu";

const sectionIds = siteData.nav.map((item) => item.id);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    lockScroll();
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1280 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const onDark = open || !scrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,border-color] duration-500 ${
          onDark
            ? "on-dark border-b border-transparent text-ivory"
            : "border-b border-line bg-ivory/92 text-forest backdrop-blur-md"
        }`}
      >
        <div className="container-site flex h-[72px] items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-9">
              {siteData.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={active === item.id ? "true" : undefined}
                    className="group relative block py-2 text-[0.75rem] font-medium uppercase tracking-[0.18em]"
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-500 ease-out-expo group-hover:scale-x-100"
                    />
                    {active === item.id ? (
                      <motion.span
                        layoutId="nav-active"
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0.5 h-px bg-current"
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      />
                    ) : null}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden min-[400px]:block">
              `n
              <Button
                href="#schedule"
                variant={onDark ? "light" : "primary"}
                arrow={false}
                magnetic
                className="whitespace-nowrap !min-h-11 !px-4 !py-2.5 !text-[0.6875rem] sm:!px-6"
              >
                Book a Class
              </Button>
            </div>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center xl:hidden"
            >
              {open ? (
                <X size={24} strokeWidth={1.4} aria-hidden="true" />
              ) : (
                <Menu size={24} strokeWidth={1.4} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <MobileMenu active={active} onClose={() => setOpen(false)} />
        ) : null}
      </AnimatePresence>
    </>
  );
}
