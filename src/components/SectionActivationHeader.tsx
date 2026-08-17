import { motion } from "motion/react";
import type { ReactNode } from "react";
import { ReplayOnFocus } from "@/components/motion/SystemMotion";
import { SYSTEM_EASE } from "@/motion/animationTimings";

export function SectionActivationHeader({
  label,
  title,
  intro,
  className = "",
}: {
  label: string;
  title?: ReactNode;
  intro?: ReactNode;
  className?: string;
}) {
  return (
    <ReplayOnFocus className={`section-activation ${className}`} enterThreshold={0.34} exitThreshold={0.08}>
      {({ active, cycle, reducedMotion }) => (
        <motion.div key={cycle} className="section-activation__inner">
          <div className="section-activation__signal" aria-hidden="true">
            <motion.em className="section-handoff-label" initial={reducedMotion ? false : {opacity:0,x:-4}} animate={active || reducedMotion ? {opacity:[0,.65,0],x:[-4,0,4]} : {opacity:0}} transition={{duration:.62,delay:.02,ease:SYSTEM_EASE}}>RECEIVED</motion.em>
            <motion.span
              initial={reducedMotion ? false : { scaleX: 0, opacity: 0.2 }}
              animate={active || reducedMotion ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0.2 }}
              transition={{ duration: 0.34, ease: SYSTEM_EASE }}
            />
            <motion.i
              initial={reducedMotion ? false : { x: 0, opacity: 0 }}
              animate={active || reducedMotion ? { x: 70, opacity: [0, 1, 0] } : { x: 0, opacity: 0 }}
              transition={{ duration: 0.52, delay: 0.04, ease: SYSTEM_EASE }}
            />
          </div>
          <motion.div
            className="technical-label section-label"
            initial={reducedMotion ? false : { opacity: 0, x: -8 }}
            animate={active || reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
            transition={{ duration: 0.36, delay: 0.1, ease: SYSTEM_EASE }}
          >
            {label}
          </motion.div>
          {title && (
            <motion.h2
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={active || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.42, delay: 0.18, ease: SYSTEM_EASE }}
            >
              {title}
            </motion.h2>
          )}
          {intro && (
            <motion.div
              className="section-activation__intro"
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              animate={active || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
              transition={{ duration: 0.42, delay: 0.26, ease: SYSTEM_EASE }}
            >
              {intro}
            </motion.div>
          )}
        </motion.div>
      )}
    </ReplayOnFocus>
  );
}
