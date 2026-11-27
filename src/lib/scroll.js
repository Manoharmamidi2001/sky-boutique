/** Small bridge so any component can scroll, lock or unlock the page. */
let lenisInstance = null;

export const setLenis = (instance) => {
  lenisInstance = instance;
};

export const getLenis = () => lenisInstance;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function scrollToId(id) {
  const target = id === "top" ? document.body : document.getElementById(id);
  if (!target) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(id === "top" ? 0 : target, {
      duration: 1.3,
      force: true,
    });
  } else {
    const top =
      id === "top" ? 0 : target.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }
  window.history.replaceState(null, "", id === "top" ? "#" : `#${id}`);
}

export function lockScroll() {
  lenisInstance?.stop();
  document.body.style.overflow = "hidden";
}

export function unlockScroll() {
  lenisInstance?.start();
  document.body.style.overflow = "";
}
