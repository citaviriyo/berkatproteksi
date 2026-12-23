"use client";

import { useEffect } from "react";

function trackPointer(element: HTMLElement, card: boolean) {
  function move(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    if (card) {
      element.style.setProperty("--spot", `${event.clientX - rect.left}px ${event.clientY - rect.top}px`);
      element.style.setProperty("--tilt", `rotateX(${-y * 5}deg) rotateY(${x * 7}deg)`);
    } else {
      element.style.setProperty("--pull", `${x * 16}px ${y * 10}px`);
    }
  }
  function reset() {
    element.style.removeProperty("--tilt");
    element.style.removeProperty("--pull");
  }
  element.addEventListener("pointermove", move);
  element.addEventListener("pointerleave", reset);
  element.addEventListener("pointercancel", reset);
  return () => {
    reset();
    element.removeEventListener("pointermove", move);
    element.removeEventListener("pointerleave", reset);
    element.removeEventListener("pointercancel", reset);
  };
}

export function PageEffects() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
    const cleanup: (() => void)[] = [];
    function clear() {
      cleanup.splice(0).forEach(dispose => dispose());
    }
    function setup() {
      clear();
      if (!motion.matches) return;
      if (mouse.matches) {
        document.querySelectorAll<HTMLElement>(".plan-card, .action-yellow, .site-header .action")
          .forEach(el => cleanup.push(trackPointer(el, el.matches(".plan-card"))));
      }
      if (!("IntersectionObserver" in window)) return;
      // Keep server-rendered content visible even before hydration.
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          entry.target.classList.add("reveal-in");
        }
      });
      const targets = document.querySelectorAll(
        ".section-title, .plan-card, .extension-list li, .claim-photo, .steps li, .faq > div"
      );
      targets.forEach(el => {
        if (el.getBoundingClientRect().top >= window.innerHeight) observer.observe(el);
      });
      cleanup.push(() => observer.disconnect());
    }
    setup();
    motion.addEventListener("change", setup);
    mouse.addEventListener("change", setup);
    return () => {
      clear();
      motion.removeEventListener("change", setup);
      mouse.removeEventListener("change", setup);
    };
  }, []);
  return null;
}
