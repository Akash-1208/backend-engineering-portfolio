import { motion } from "motion/react";
import type { ComponentProps, ReactNode } from "react";
import { useReplayOnFocus } from "@/motion/useReplayOnFocus";
import { MOTION, SYSTEM_EASE } from "@/motion/animationTimings";

type MotionSpanProps = ComponentProps<typeof motion.span>;
type MotionPathProps = ComponentProps<typeof motion.path>;

export function EventPulse({ className = "", ...props }: MotionSpanProps) {
  return <motion.span className={`event-pulse ${className}`} aria-hidden="true" {...props} />;
}

export function AnimatedPath({ className = "", ...props }: MotionPathProps) {
  return <motion.path className={className} fill="none" {...props} />;
}

export function ReplayOnFocus({
  children,
  className = "",
  enterThreshold = 0.42,
  exitThreshold = 0.12,
}: {
  children: (state: { active: boolean; cycle: number; reducedMotion: boolean }) => ReactNode;
  className?: string;
  enterThreshold?: number;
  exitThreshold?: number;
}) {
  const { ref, active, cycle, reducedMotion } = useReplayOnFocus<HTMLDivElement>({ enterThreshold, exitThreshold });
  return <div ref={ref} className={className} data-focus-state={active ? "active" : "idle"}>{children({ active, cycle, reducedMotion })}</div>;
}

export function TimelineSignal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <ReplayOnFocus className={className} enterThreshold={0.36}>
      {({ active, cycle, reducedMotion }) => (
        <motion.div
          key={cycle}
          initial={reducedMotion ? false : { opacity: 0.35, y: 8 }}
          animate={active || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 8 }}
          transition={{ duration: MOTION.reveal, delay, ease: SYSTEM_EASE }}
        >
          {children}
        </motion.div>
      )}
    </ReplayOnFocus>
  );
}

export function RevealOnFocus({ children, className = "", delay = 0, amount = 0.34 }: { children: ReactNode; className?: string; delay?: number; amount?: number }) {
  return (
    <ReplayOnFocus className={className} enterThreshold={amount} exitThreshold={0.08}>
      {({ active, cycle, reducedMotion }) => (
        <motion.div
          key={cycle}
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={active || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: MOTION.reveal, delay, ease: SYSTEM_EASE }}
        >
          {children}
        </motion.div>
      )}
    </ReplayOnFocus>
  );
}

export function ProcessingLabel({
  children,
  active,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  active: boolean;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.span
      className={`processing-label technical-label ${className}`}
      initial={{ opacity: 0, y: 3 }}
      animate={active ? { opacity: [0, 1, 1, 0], y: [3, 0, 0, -2] } : { opacity: 0, y: 3 }}
      transition={{ duration: 1.05, delay, times: [0, 0.18, 0.72, 1], ease: SYSTEM_EASE }}
      aria-hidden="true"
    >
      {children}
    </motion.span>
  );
}
