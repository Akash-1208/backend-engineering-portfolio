import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { SystemNode } from "@/components/TechnicalPrimitives";
import { ProcessingLabel, ReplayOnFocus } from "@/components/motion/SystemMotion";
import { PathFollower } from "@/components/motion/PathFollower";

function MiniSequence({active,cycle,reducedMotion}:{active:boolean;cycle:number;reducedMotion:boolean}) {
  const [capture,setCapture]=useState(reducedMotion); const [rethrow,setRethrow]=useState(reducedMotion);
  useEffect(()=>{setCapture(reducedMotion);setRethrow(reducedMotion)},[active,cycle,reducedMotion]);
  return <>
    <motion.div className="error-mini__annotation technical-label" animate={{opacity:active||reducedMotion?1:.2}}>@TrackErrors</motion.div>
    <span className="connector-vertical" aria-hidden="true"/>
    <SystemNode active>AOP INTERCEPTOR</SystemNode>
    <motion.div className="error-exception technical-label" animate={{opacity:active||reducedMotion?1:0}}>EXCEPTION</motion.div>
    <ProcessingLabel active={active&&!reducedMotion} className="error-status-label">INTERCEPTED</ProcessingLabel>
    <div className="error-mini-fork-v2">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><PathFollower d="M50 8 L25 58" active={active&&!capture} cycle={cycle} duration={780} delay={620} reducedMotion={reducedMotion} pathClassName="error-fork-path" packetClassName="path-packet" onArrive={()=>setCapture(true)}/><PathFollower d="M50 8 L75 58" active={active&&!rethrow} cycle={cycle+1} duration={560} delay={620} reducedMotion={reducedMotion} pathClassName="error-fork-path" packetClassName="path-packet" onArrive={()=>setRethrow(true)}/></svg>
      <div className="error-mini-node error-mini-node--capture"><SystemNode active={capture}>CAPTURE</SystemNode><span className="branch-caption technical-label">ASYNC → BACKEND</span></div>
      <div className="error-mini-node error-mini-node--rethrow"><SystemNode active={rethrow}>RETHROW</SystemNode><span className="branch-caption technical-label">ORIGINAL → CALLER</span></div>
    </div>
  </>;
}
export function ErrorTrackerMini() { return <ReplayOnFocus className="error-mini" enterThreshold={0.42} exitThreshold={0.1}>{(state)=><MiniSequence {...state}/>}</ReplayOnFocus>; }
