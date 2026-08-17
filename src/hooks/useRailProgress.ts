import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useReducedMotion } from "motion/react";
import { HOME_SECTIONS } from "@/hooks/useSectionObserver";
import { useActiveSection } from "@/context/ActiveSectionContext";

const RAIL_STEP = 56;

export function useRailProgress() {
  const { pathname } = useLocation();
  const active = useActiveSection();
  const reduceMotion = useReducedMotion();
  const [position, setPosition] = useState(0);

  useEffect(() => {
    if (pathname !== "/") return;

    if (reduceMotion) {
      setPosition(Math.max(0, HOME_SECTIONS.indexOf(active)) * RAIL_STEP);
      return;
    }

    let raf = 0;

    const update = () => {
      raf = 0;
      const elements = HOME_SECTIONS
        .map((id) => document.getElementById(id))
        .filter(Boolean) as HTMLElement[];
      if (elements.length !== HOME_SECTIONS.length) return;

      // The packet represents the content crossing a stable reading line in the viewport.
      // Mapping that line to real section offsets keeps the rail synchronized even when
      // sections have very different heights.
      const anchor = window.scrollY + window.innerHeight * 0.4;
      const sectionAnchors = elements.map((el) => el.offsetTop + Math.min(el.offsetHeight * 0.16, 120));

      if (anchor <= sectionAnchors[0]) {
        setPosition(0);
        return;
      }

      const last = sectionAnchors.length - 1;
      if (anchor >= sectionAnchors[last]) {
        setPosition(last * RAIL_STEP);
        return;
      }

      for (let index = 0; index < last; index += 1) {
        const from = sectionAnchors[index];
        const to = sectionAnchors[index + 1];
        if (anchor >= from && anchor < to) {
          const localProgress = Math.min(1, Math.max(0, (anchor - from) / Math.max(1, to - from)));
          setPosition((index + localProgress) * RAIL_STEP);
          return;
        }
      }
    };

    const requestUpdate = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [pathname, active, reduceMotion]);

  return { position, step: RAIL_STEP, reduceMotion: Boolean(reduceMotion) };
}
