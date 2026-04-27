"use client";
import { RefObject, useEffect, useState } from "react";

export function useStickyCards(
  wrapperRef: RefObject<HTMLElement | null>,
  cardCount: number
): number {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const isDesktopMq = window.matchMedia("(min-width: 768px)");
    if (!isDesktopMq.matches) return;

    const handleScroll = () => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const wrapperTop =
        wrapper.getBoundingClientRect().top + window.scrollY;
      const scrollable = wrapper.offsetHeight - window.innerHeight;
      const progress = Math.max(
        0,
        Math.min(1, (window.scrollY - wrapperTop) / scrollable)
      );
      setActiveIndex(Math.min(cardCount - 1, Math.floor(progress * cardCount)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const onMqChange = (e: MediaQueryListEvent) => {
      if (!e.matches) setActiveIndex(0);
    };
    isDesktopMq.addEventListener("change", onMqChange);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      isDesktopMq.removeEventListener("change", onMqChange);
    };
  }, [wrapperRef, cardCount]);

  return activeIndex;
}
