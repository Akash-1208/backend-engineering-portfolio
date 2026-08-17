import type { Variants } from "motion/react";
import { MOTION, SYSTEM_EASE } from "@/motion/animationTimings";

export const fadeReveal: Variants = {
  idle: { opacity: 0, y: 10 },
  active: { opacity: 1, y: 0, transition: { duration: MOTION.reveal, ease: SYSTEM_EASE } },
};

export const nodeActivate: Variants = {
  idle: { opacity: 0.26, scale: 0.96 },
  active: { opacity: 1, scale: 1, transition: { duration: MOTION.normal, ease: SYSTEM_EASE } },
};

export const pathDraw: Variants = {
  idle: { pathLength: 0, opacity: 0.25 },
  active: { pathLength: 1, opacity: 1, transition: { duration: MOTION.system, ease: SYSTEM_EASE } },
};

export const technicalLabel: Variants = {
  idle: { opacity: 0, y: 4 },
  active: { opacity: 1, y: 0, transition: { duration: MOTION.normal, ease: SYSTEM_EASE } },
};

export const failureState: Variants = {
  idle: { opacity: 0, scale: 0.82 },
  active: { opacity: 1, scale: 1, transition: { duration: MOTION.normal, ease: SYSTEM_EASE } },
};
