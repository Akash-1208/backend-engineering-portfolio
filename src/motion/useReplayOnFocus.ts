import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

type ReplayOptions = {
  enterThreshold?: number;
  exitThreshold?: number;
  rootMargin?: string;
};

/**
 * Hysteresis-based viewport lifecycle for narrative technical animations.
 * A visual plays once after becoming meaningfully visible, remains completed
 * through small scroll movements, resets only after it mostly leaves, and is
 * then armed for the next meaningful re-entry.
 */
export function useReplayOnFocus<T extends HTMLElement>({
  enterThreshold = 0.42,
  exitThreshold = 0.12,
  rootMargin = "0px 0px -4% 0px",
}: ReplayOptions = {}) {
  const ref = useRef<T | null>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const [active, setActive] = useState(reducedMotion);
  const [cycle, setCycle] = useState(0);
  const armed = useRef(true);

  useEffect(() => {
    if (reducedMotion) {
      setActive(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const thresholds = Array.from(new Set([0, exitThreshold, enterThreshold, 1])).sort((a, b) => a - b);
    const observer = new IntersectionObserver(
      ([entry]) => {
        const ratio = entry.intersectionRatio;
        if (armed.current && entry.isIntersecting && ratio >= enterThreshold) {
          armed.current = false;
          setCycle((value) => value + 1);
          setActive(true);
          return;
        }

        if (!armed.current && (!entry.isIntersecting || ratio <= exitThreshold)) {
          armed.current = true;
          setActive(false);
        }
      },
      { threshold: thresholds, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [enterThreshold, exitThreshold, rootMargin, reducedMotion]);

  return { ref, active: reducedMotion ? true : active, cycle, reducedMotion };
}
