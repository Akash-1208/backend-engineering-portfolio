import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

const STEP = 38;

export function useProjectRailProgress(sectionIds: string[], activeId: string) {
  const reducedMotion = Boolean(useReducedMotion());
  const [position, setPosition] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setPosition(Math.max(0, sectionIds.indexOf(activeId)) * STEP);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const nodes = sectionIds.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
      if (nodes.length !== sectionIds.length || !nodes.length) return;
      const readingLine = window.scrollY + window.innerHeight * 0.42;
      const anchors = nodes.map((node) => node.offsetTop + Math.min(node.offsetHeight * 0.12, 90));
      if (readingLine <= anchors[0]) return setPosition(0);
      const last = anchors.length - 1;
      if (readingLine >= anchors[last]) return setPosition(last * STEP);
      for (let index = 0; index < last; index += 1) {
        if (readingLine >= anchors[index] && readingLine < anchors[index + 1]) {
          const local = (readingLine - anchors[index]) / Math.max(1, anchors[index + 1] - anchors[index]);
          setPosition((index + Math.max(0, Math.min(1, local))) * STEP);
          break;
        }
      }
    };
    const requestUpdate = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", requestUpdate, { passive: true });
    addEventListener("resize", requestUpdate);
    return () => {
      removeEventListener("scroll", requestUpdate);
      removeEventListener("resize", requestUpdate);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [activeId, reducedMotion, sectionIds]);

  return { position, step: STEP, reducedMotion };
}
