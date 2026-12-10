"use client";

import { useEffect } from "react";

// One observer for every <Reveal> on the page. Blocks already on screen when the page
// hydrates stay as they are; only blocks below the fold fade in as they scroll into view.
export default function RevealObserver() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const below = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.reveal = "shown";
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.12 },
    );

    for (const el of below) {
      el.dataset.reveal = "pending";
      io.observe(el);
    }

    return () => {
      io.disconnect();
      // Don't leave anything hidden if this unmounts mid-way.
      for (const el of below) if (el.dataset.reveal === "pending") el.dataset.reveal = "";
    };
  }, []);

  return null;
}
