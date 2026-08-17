import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ProtocolLabel, SystemNode, TimestampLabel } from "@/components/TechnicalPrimitives";
import { ProcessingLabel, ReplayOnFocus } from "@/components/motion/SystemMotion";
import { PathFollower } from "@/components/motion/PathFollower";

const lifecycle = [{ name:"ACCEPTED", time:"+2s" },{ name:"STARTED", time:"+4s" },{ name:"COMPLETED", time:"+8s" }];

function LifecycleSequence({active,cycle,reducedMotion}:{active:boolean;cycle:number;reducedMotion:boolean}) {
  const [reached,setReached]=useState(reducedMotion?2:-1);
  useEffect(()=>setReached(reducedMotion?2:-1),[active,cycle,reducedMotion]);
  return <>
    <div className="async-lifecycle__request"><span className="technical-label">APPLICATION</span><span className="async-lifecycle__request-line">POST /mission</span></div>
    <div className="async-lifecycle__sim">
      <SystemNode active>ASYNCSIM</SystemNode>
      <motion.div className="ack-branch" animate={{opacity:active||reducedMotion?1:.25}}><span className="event-line event-line--horizontal"/><div className="ack-pill"><TimestampLabel>0ms</TimestampLabel><strong>202 ACK</strong></div></motion.div>
      <ProcessingLabel active={active&&!reducedMotion} className="async-status-label">RECEIVED → RESPONDED</ProcessingLabel>
    </div>
    <div className="async-lifecycle__timeline async-lifecycle__timeline--path">
      <svg viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true"><PathFollower d="M12 12 H88" active={active} cycle={cycle} duration={1850} delay={520} reducedMotion={reducedMotion} pathClassName="timeline-path" packetClassName="path-packet" milestones={[{at:.062,onReach:()=>setReached((r)=>Math.max(r,0))},{at:.5,onReach:()=>setReached((r)=>Math.max(r,1))},{at:.939,onReach:()=>setReached((r)=>Math.max(r,2))}]}/></svg>
      {lifecycle.map((item,index)=><motion.div className={`timeline-event ${reached>=index?"is-reached":""}`} key={`${cycle}-${item.name}`} animate={{opacity:reached>=index||reducedMotion?1:.28}}><span className="timeline-dot"/><TimestampLabel>{item.time}</TimestampLabel><strong>{item.name}</strong></motion.div>)}
    </div>
    <div className="async-lifecycle__protocols"><ProtocolLabel>HTTP CALLBACK</ProtocolLabel><ProtocolLabel>STOMP</ProtocolLabel><ProtocolLabel>WAMP</ProtocolLabel></div>
    <div className="async-lifecycle__future technical-label">HTTP COMPLETE · ASYNC WORK CONTINUES</div>
  </>;
}

export function AsyncLifecycle() {
  return <ReplayOnFocus className="async-lifecycle" enterThreshold={0.42} exitThreshold={0.1}>{(state)=><LifecycleSequence {...state}/>}</ReplayOnFocus>;
}
