import { useEffect, useRef } from "react";

type Milestone = { at: number; onReach: () => void };

type PathFollowerProps = {
  d: string;
  active: boolean;
  cycle: number;
  duration?: number;
  delay?: number;
  repeat?: boolean;
  repeatDelay?: number;
  pathClassName?: string;
  packetClassName?: string;
  packetLabel?: string;
  draw?: boolean;
  revealed?: boolean;
  showPacket?: boolean;
  reducedMotion?: boolean;
  milestones?: Milestone[];
  onStart?: () => void;
  onArrive?: () => void;
  arrivalHold?: number;
};

/**
 * Renders a connector and moves its packet by sampling that exact SVG path.
 * Connector geometry and packet trajectory therefore have a single source of truth.
 * The RAF loop mutates SVG attributes directly, avoiding React state updates per frame.
 */
export function PathFollower({
  d,
  active,
  cycle,
  duration = 900,
  delay = 0,
  repeat = false,
  repeatDelay = 0,
  pathClassName = "event-path",
  packetClassName = "path-packet",
  packetLabel,
  draw = false,
  revealed = false,
  showPacket = true,
  reducedMotion = false,
  milestones = [],
  onStart,
  onArrive,
  arrivalHold = 0,
}: PathFollowerProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const packetRef = useRef<SVGCircleElement>(null);
  const labelRef = useRef<SVGTextElement>(null);
  const frameRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const milestonesRef = useRef(milestones);
  const onStartRef = useRef(onStart);
  const onArriveRef = useRef(onArrive);

  useEffect(() => { milestonesRef.current = milestones; }, [milestones]);
  useEffect(() => { onStartRef.current = onStart; }, [onStart]);
  useEffect(() => { onArriveRef.current = onArrive; }, [onArrive]);

  useEffect(() => {
    const path = pathRef.current;
    const packet = packetRef.current;
    const label = labelRef.current;
    if (!path) return;

    const total = path.getTotalLength();
    path.style.strokeDasharray = draw ? `${total}` : "";
    path.style.strokeDashoffset = draw && !reducedMotion && !revealed ? `${total}` : "0";

    if (packet) {
      const p = path.getPointAtLength(reducedMotion ? total : 0);
      packet.setAttribute("cx", String(p.x));
      packet.setAttribute("cy", String(p.y));
      packet.style.opacity = reducedMotion || !active ? "0" : "1";
    }
    if (label) {
      const p = path.getPointAtLength(reducedMotion ? total : 0);
      label.setAttribute("x", String(p.x + 2.2));
      label.setAttribute("y", String(p.y - 2.2));
      label.style.opacity = reducedMotion || !active ? "0" : "1";
    }

    if (reducedMotion || !active) return;

    let cancelled = false;
    let startedAt = 0;
    const reached = new Set<number>();

    const cleanup = () => {
      if (frameRef.current != null) cancelAnimationFrame(frameRef.current);
      if (timerRef.current != null) window.clearTimeout(timerRef.current);
      frameRef.current = null;
      timerRef.current = null;
    };

    const startRun = () => {
      if (cancelled) return;
      reached.clear();
      startedAt = performance.now();
      onStartRef.current?.();
      if (draw) path.style.strokeDashoffset = `${total}`;
      if (packet) packet.style.opacity = showPacket ? "1" : "0";
      if (label) label.style.opacity = packetLabel ? "1" : "0";

      const tick = (now: number) => {
        if (cancelled) return;
        const raw = Math.min(1, (now - startedAt) / duration);
        // Smoothstep keeps starts/stops controlled while preserving exact geometry.
        const progress = raw * raw * (3 - 2 * raw);
        const point = path.getPointAtLength(total * progress);
        if (packet) {
          packet.setAttribute("cx", String(point.x));
          packet.setAttribute("cy", String(point.y));
        }
        if (label) {
          label.setAttribute("x", String(point.x + 2.2));
          label.setAttribute("y", String(point.y - 2.2));
        }
        if (draw) path.style.strokeDashoffset = String(total * (1 - progress));

        milestonesRef.current.forEach((milestone, index) => {
          if (!reached.has(index) && progress >= milestone.at) {
            reached.add(index);
            milestone.onReach();
          }
        });

        if (raw < 1) {
          frameRef.current = requestAnimationFrame(tick);
          return;
        }

        onArriveRef.current?.();
        const finishArrival = () => {
          if (cancelled) return;
          if (packet) packet.style.opacity = "0";
          if (label) label.style.opacity = "0";
          if (repeat) timerRef.current = window.setTimeout(startRun, repeatDelay);
        };
        if (arrivalHold > 0) timerRef.current = window.setTimeout(finishArrival, arrivalHold);
        else finishArrival();
      };

      frameRef.current = requestAnimationFrame(tick);
    };

    timerRef.current = window.setTimeout(startRun, delay);
    return () => { cancelled = true; cleanup(); };
  }, [active, arrivalHold, cycle, d, delay, draw, duration, reducedMotion, repeat, repeatDelay, revealed, showPacket]);

  return (
    <>
      <path ref={pathRef} d={d} className={pathClassName} fill="none" />
      {showPacket && <circle ref={packetRef} r="1.15" className={packetClassName} aria-hidden="true" />}
      {packetLabel && <text ref={labelRef} className="path-packet-label" aria-hidden="true">{packetLabel}</text>}
    </>
  );
}
