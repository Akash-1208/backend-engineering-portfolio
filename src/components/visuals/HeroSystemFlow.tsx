import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { DataStoreNode, QueueNode, SystemNode } from "@/components/TechnicalPrimitives";
import { ProcessingLabel, ReplayOnFocus } from "@/components/motion/SystemMotion";
import { PathFollower } from "@/components/motion/PathFollower";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const DESKTOP_ROUTES = {
  clientApi: "M22 50 H28",
  apiService: "M44 50 H50",
  serviceQueue: "M66 50 C69 50 70 32 72 32",
  queueDb: "M78 36 V64",
  response: "M72 72 C58 86 36 86 20 57",
};
const MOBILE_ROUTES = {
  clientApi: "M50 18 V26",
  apiService: "M50 36 V44",
  serviceQueue: "M50 54 V63",
  queueDb: "M50 73 V82",
  response: "M56 87 C82 87 82 13 56 13",
};

function HeroSequence({ active, cycle, reducedMotion }: { active: boolean; cycle: number; reducedMotion: boolean }) {
  const mobile = useMediaQuery("(max-width: 767px)");
  const routes = mobile ? MOBILE_ROUTES : DESKTOP_ROUTES;
  const [stage, setStage] = useState(reducedMotion ? 5 : 0);

  useEffect(() => {
    setStage(reducedMotion ? 5 : 0);
  }, [active, cycle, reducedMotion]);

  useEffect(() => {
    if (!active || reducedMotion || stage !== 5) return;
    const timer = window.setTimeout(() => setStage(0), 3600);
    return () => window.clearTimeout(timer);
  }, [active, reducedMotion, stage]);

  const reached = (value: number) => reducedMotion || stage >= value;

  return (
    <>
      <div className="hero-flow__grid" aria-hidden="true" />
      <svg className="hero-flow__paths" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <PathFollower d={routes.clientApi} active={active && stage === 0} cycle={cycle + stage} duration={560} delay={180} arrivalHold={90} reducedMotion={reducedMotion} onArrive={() => setStage(1)} />
        <PathFollower d={routes.apiService} active={active && stage === 1} cycle={cycle + stage} duration={560} delay={120} arrivalHold={90} reducedMotion={reducedMotion} onArrive={() => setStage(2)} />
        <PathFollower d={routes.serviceQueue} active={active && stage === 2} cycle={cycle + stage} duration={700} delay={120} arrivalHold={100} reducedMotion={reducedMotion} pathClassName="event-path event-path--dashed" onArrive={() => setStage(3)} />
        <PathFollower d={routes.queueDb} active={active && stage === 3} cycle={cycle + stage} duration={620} delay={140} arrivalHold={120} reducedMotion={reducedMotion} onArrive={() => setStage(4)} />
        <PathFollower d={routes.response} active={active && stage === 4} cycle={cycle + stage} duration={1250} delay={180} arrivalHold={120} reducedMotion={reducedMotion} pathClassName="event-path hero-response-path" packetClassName="path-packet path-packet--response" onArrive={() => setStage(5)} />
      </svg>

      <div className="hero-flow__node hero-flow__node--client">
        <SystemNode active={stage === 0 || stage === 5}>CLIENT</SystemNode>
        <ProcessingLabel active={active && !reducedMotion && stage === 0}>HTTP</ProcessingLabel>
      </div>
      <div className="hero-flow__node hero-flow__node--api">
        <SystemNode active={reached(1) && stage < 2}>API</SystemNode>
        <ProcessingLabel active={active && !reducedMotion && stage === 1}>ROUTE</ProcessingLabel>
      </div>
      <div className="hero-flow__node hero-flow__node--service">
        <SystemNode active={reached(2) && stage < 3}>SERVICE</SystemNode>
        <ProcessingLabel active={active && !reducedMotion && stage === 2}>PUBLISH</ProcessingLabel>
      </div>
      <div className="hero-flow__node hero-flow__node--event">
        <QueueNode label="EVENT / WORKER" active={reached(3) && stage < 4}/>
        <ProcessingLabel active={active && !reducedMotion && stage === 3}>CONSUME</ProcessingLabel>
      </div>
      <div className="hero-flow__node hero-flow__node--db">
        <DataStoreNode label="DATABASE" detail="records / state" active={reached(4)} persisted={reached(4)}/>
        <ProcessingLabel active={active && !reducedMotion && stage === 4}>PERSISTED</ProcessingLabel>
      </div>

      <motion.div className="hero-flow__caption technical-label" animate={{ opacity: active ? 1 : 0.7 }}>REQUEST → ROUTE → PUBLISH → CONSUME → PERSIST → RESPONSE</motion.div>
      <motion.span className="hero-response-label technical-label" animate={{ opacity: stage === 5 ? 1 : 0 }}>RESPONSE COMPLETE</motion.span>
    </>
  );
}

export function HeroSystemFlow() {
  return (
    <ReplayOnFocus className="hero-flow" enterThreshold={0.28} exitThreshold={0.05}>
      {(state) => <HeroSequence {...state} />}
    </ReplayOnFocus>
  );
}
