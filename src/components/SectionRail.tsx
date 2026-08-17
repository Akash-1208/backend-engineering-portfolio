import { motion, useReducedMotion } from "motion/react";
import { useLocation } from "react-router-dom";
import { HOME_SECTIONS } from "@/hooks/useSectionObserver";
import { useActiveSection } from "@/context/ActiveSectionContext";
import { useRailProgress } from "@/hooks/useRailProgress";
import { MobileProgress } from "@/components/MobileProgress";

const labels: Record<(typeof HOME_SECTIONS)[number], string> = {
  work: "WORK", systems: "SYSTEMS", experience: "EXPERIENCE", stack: "STACK", about: "ABOUT", direction: "DIRECTION", contact: "CONTACT",
};

export function SectionRail() {
  const active = useActiveSection();
  const { pathname } = useLocation();
  const { position, step } = useRailProgress();
  const reducedMotion = Boolean(useReducedMotion());
  if (pathname !== "/") return null;

  const activeIndex = Math.max(0, HOME_SECTIONS.indexOf(active));
  const max = (HOME_SECTIONS.length - 1) * step;
  const completedHeight = Math.max(0, Math.min(position, max));
  const progress = max ? completedHeight / max : 0;

  return (
    <>
      <aside className="section-rail glass-rail" aria-label="Homepage sections">
        <div className="glass-rail__header technical-label">SYSTEM FLOW</div>
        <div className="section-rail__track" aria-hidden="true" />
        <div className="section-rail__track section-rail__track--complete" style={{ height: completedHeight }} aria-hidden="true" />
        {!reducedMotion && <span className="section-rail__trail" style={{ transform: `translate3d(0, ${Math.max(0, position - 20)}px, 0)` }} aria-hidden="true" />}
        <span className="section-rail__packet" style={{ transform: `translate3d(0, ${reducedMotion ? activeIndex * step : position}px, 0)` }} aria-hidden="true"><i/></span>
        <nav>
          {HOME_SECTIONS.map((section, index) => {
            const isActive = active === section;
            const completed = index < activeIndex;
            return (
              <a key={section} className={`section-rail__item ${isActive ? "is-active" : ""} ${completed ? "is-complete" : ""}`} href={`#${section}`} aria-current={isActive ? "location" : undefined}>
                <span className="section-rail__node">{isActive && !reducedMotion && <motion.i key={section} className="section-rail__arrival" initial={{scale:.75,opacity:.55}} animate={{scale:[.75,1.7],opacity:[.55,0]}} transition={{duration:.62}}/>}</span>
                <span className="section-rail__index">{String(index + 1).padStart(2, "0")}</span>
                <span className="section-rail__label">{labels[section]}</span>
              </a>
            );
          })}
        </nav>
      </aside>
      <MobileProgress index={activeIndex} total={HOME_SECTIONS.length} label={labels[active]} progress={progress}/>
    </>
  );
}
