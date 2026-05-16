import { animate, inView } from "motion";

/**
 * Reveal-on-view helper. Targets elements matching `selector` and fades them
 * up once when they enter the viewport. Hard short-circuits when the user has
 * `prefers-reduced-motion: reduce` enabled — sets the final state instantly
 * and never calls `animate`.
 */
export function revealOnView(selector: string = "[data-reveal]") {
  const els = document.querySelectorAll<HTMLElement>(selector);
  if (els.length === 0) return;

  const rm = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (rm.matches) {
    els.forEach((el) => {
      el.style.opacity = "1";
      el.style.transform = "none";
    });
    return;
  }

  inView(
    els,
    (el) => {
      animate(
        el as HTMLElement,
        { opacity: [0, 1], transform: ["translateY(12px)", "translateY(0)"] },
        { duration: 0.42, easing: [0.22, 1, 0.36, 1] },
      );
      return () => {};
    },
    { amount: 0.2 },
  );
}
