import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { DataStoreNode, FailureMarker, ProtocolLabel, SystemNode, TimestampLabel } from "@/components/TechnicalPrimitives";
import { ReplayOnFocus } from "@/components/motion/SystemMotion";
import { PathFollower } from "@/components/motion/PathFollower";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { SYSTEM_EASE } from "@/motion/animationTimings";

const ease = SYSTEM_EASE;

function AsyncHeroSequence({ active, cycle, reducedMotion }: { active: boolean; cycle: number; reducedMotion: boolean }) {
  const mobile = useMediaQuery("(max-width: 767px)");
  const [syncPhase, setSyncPhase] = useState(reducedMotion ? 3 : 0);
  const [ackReached, setAckReached] = useState(reducedMotion);
  const [timelineStage, setTimelineStage] = useState(reducedMotion ? 2 : -1);
  const sync = ["MATCH TEMPLATE","ASSERT","EXTRACT VARIABLES"];
  const steps = [["ACCEPTED","+2s"],["STARTED","+4s"],["COMPLETED","+8s"]] as const;

  useEffect(() => {
    setSyncPhase(reducedMotion ? 3 : 0);
    setAckReached(reducedMotion);
    setTimelineStage(reducedMotion ? 2 : -1);
    if (!active || reducedMotion) return;
    const timers = [
      window.setTimeout(() => setSyncPhase(1), 180),
      window.setTimeout(() => setSyncPhase(2), 420),
      window.setTimeout(() => setSyncPhase(3), 680),
    ];
    return () => timers.forEach(window.clearTimeout);
  }, [active, cycle, reducedMotion]);

  return <>
    <div className="async-stage-label technical-label">SYNCHRONOUS / REQUEST</div>
    <div className="async-sync-lanes">
      <div className="async-sync-source"><span className="technical-label">APPLICATION</span><strong>POST /mission</strong></div>
      <div className="async-sync-pipeline">
        {sync.map((label,index)=><motion.div key={`${cycle}-${label}`} className={`async-sync-stage ${syncPhase > index ? "is-reached" : ""}`} animate={{opacity: syncPhase > index || reducedMotion ? 1 : .22}}><span className="async-sync-stage__index">0{index+1}</span><strong>{label}</strong></motion.div>)}
      </div>
      <svg className="async-ack-route" viewBox={mobile ? "0 0 20 100" : "0 0 100 20"} preserveAspectRatio="none" aria-hidden="true">
        <PathFollower d={mobile ? "M10 0 V100" : "M0 10 H100"} active={active && syncPhase === 3 && !ackReached} cycle={cycle} duration={540} delay={80} arrivalHold={110} reducedMotion={reducedMotion} pathClassName="event-path async-ack-path" packetClassName="path-packet" onArrive={() => setAckReached(true)} />
      </svg>
      <motion.div className={`async-ack-card ${ackReached ? "is-reached" : ""}`} animate={{opacity: ackReached || reducedMotion ? 1 : .32, scale: ackReached || reducedMotion ? 1 : .985}}>
        <span className="technical-label async-ack-card__time">0ms</span>
        <strong>202 ACK</strong>
        <span className="technical-label async-ack-card__status">HTTP COMPLETE ✓</span>
      </motion.div>
    </div>
    <motion.div className="async-phase-divider" animate={{scaleX:ackReached||reducedMotion?1:0,opacity:ackReached||reducedMotion?1:0}} transition={{duration:.36,ease}}><span className="technical-label">SYNCHRONOUS REQUEST CLOSED</span></motion.div>
    <motion.div className="async-stage-label technical-label async-stage-label--async" animate={{opacity:ackReached||reducedMotion?1:0}}>ASYNCHRONOUS / WORK CONTINUES</motion.div>
    <div className="async-hero-flow__timeline async-hero-flow__timeline--safe">
      <svg className="async-timeline-svg" viewBox="0 0 100 250" preserveAspectRatio="none" aria-hidden="true">
        <PathFollower d="M24 0 V42" active={active && ackReached && timelineStage < 0} cycle={cycle} duration={520} delay={180} arrivalHold={110} reducedMotion={reducedMotion} pathClassName="async-timeline-path" packetClassName="path-packet" draw revealed={timelineStage >= 0} onArrive={()=>setTimelineStage(0)}/>
        <PathFollower d="M24 42 V125" active={active && timelineStage === 0} cycle={cycle+1} duration={650} delay={110} arrivalHold={110} reducedMotion={reducedMotion} pathClassName="async-timeline-path" packetClassName="path-packet" draw revealed={timelineStage >= 1} onArrive={()=>setTimelineStage(1)}/>
        <PathFollower d="M24 125 V208" active={active && timelineStage === 1} cycle={cycle+2} duration={650} delay={110} arrivalHold={120} reducedMotion={reducedMotion} pathClassName="async-timeline-path" packetClassName="path-packet" draw revealed={timelineStage >= 2} onArrive={()=>setTimelineStage(2)}/>
      </svg>
      {steps.map(([label,time],index)=><motion.div className={`async-hero-flow__step async-event-row ${timelineStage >= index ? "is-reached" : ""}`} key={`${cycle}-${label}`} animate={{opacity: timelineStage >= index || reducedMotion ? 1 : .25, y:0}}><span className="async-event-row__node"/><span className="async-event-row__time"><TimestampLabel>{time}</TimestampLabel></span><span className="async-event-row__content"><strong>{label}</strong><small className="technical-label">{timelineStage >= index || reducedMotion ? "DELIVERED" : "SCHEDULED"}</small></span></motion.div>)}
    </div>
  </>;
}

export function AsyncHeroLifecycle() {
  return <ReplayOnFocus className="async-hero-flow async-hero-flow--staged" enterThreshold={0.32} exitThreshold={0.08}>{(state)=><AsyncHeroSequence {...state}/>}</ReplayOnFocus>;
}

export function AsyncPersistenceNode() {
  return <ReplayOnFocus className="async-persistence-flow" enterThreshold={0.38} exitThreshold={0.08}>{({active,cycle,reducedMotion}) => <PersistenceSequence active={active} cycle={cycle} reducedMotion={reducedMotion}/>}</ReplayOnFocus>;
}
function PersistenceSequence({active,cycle,reducedMotion}:{active:boolean;cycle:number;reducedMotion:boolean}) {
  const [persisted,setPersisted]=useState(reducedMotion);
  useEffect(()=>setPersisted(reducedMotion),[active,cycle,reducedMotion]);
  return <><span className="technical-label">RUN STATE</span><svg viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true"><PathFollower d="M0 7 H100" active={active&&!persisted} cycle={cycle} duration={720} delay={180} reducedMotion={reducedMotion} onArrive={()=>setPersisted(true)} /></svg><DataStoreNode label="POSTGRESQL" detail="config + run state" active={persisted||reducedMotion} persisted={persisted||reducedMotion}/></>;
}

export function MockVsAsync() {
  return <ReplayOnFocus className="mock-async-compare" enterThreshold={0.35} exitThreshold={0.08}>
    {({active,cycle,reducedMotion}) => <>
      <div className="compare-lane"><div className="technical-label">SIMPLE HTTP MOCK</div><div className="compare-horizontal"><SystemNode>REQUEST</SystemNode><motion.span key={`simple-${cycle}`} initial={reducedMotion?false:{scaleX:0}} animate={active||reducedMotion?{scaleX:1}:{scaleX:0}} transition={{duration:.35,ease}}/><SystemNode>RESPONSE</SystemNode></div><p>One request ends with one response.</p></div>
      <div className="compare-lane compare-lane--async"><div className="technical-label">ASYNCHRONOUS VENDOR</div><div className="compare-async-flow"><SystemNode active>REQUEST</SystemNode><motion.div className="compare-ack" initial={reducedMotion?false:{opacity:.2}} animate={active||reducedMotion?{opacity:1}:{opacity:.2}} transition={{delay:.45}}><span/> ACK</motion.div>{["ACCEPTED","STARTED","COMPLETED"].map((step,index)=><motion.div key={`${cycle}-${step}`} className="compare-async-step" initial={reducedMotion?false:{opacity:.18,x:-8}} animate={active||reducedMotion?{opacity:1,x:0}:{opacity:.18,x:-8}} transition={{duration:.35,delay:.72+index*.38}}><TimestampLabel>+{[2,5,8][index]}s</TimestampLabel><strong>{step}</strong></motion.div>)}</div><p>The HTTP call returns, while the logical interaction continues.</p></div>
    </>}
  </ReplayOnFocus>;
}

export function TemplateExecutionPipeline() {
  const configuration = [["TRIGGER","POST /vendor/{operation}"],["ASSERTIONS","request fields / allowed values"],["VARIABLES","body.order.id → $missionId"],["RESPONSE","202 + rendered payload"],["ASYNC STEPS","delayed lifecycle events"]] as const;
  const runtime = [["REQUEST","match template"],["CONTEXT","assert + extract"],["ACK","render immediate response"],["SCHEDULE","prepare async work"],["DELIVER","callbacks / events"]] as const;
  return <ReplayOnFocus className="config-runtime" enterThreshold={0.32} exitThreshold={0.08}>
    {({active,cycle,reducedMotion}) => <>
      <div className="config-runtime__column"><span className="technical-label">CONFIGURATION</span>{configuration.map(([title,detail],index)=><motion.div key={`${cycle}-c-${title}`} className="config-runtime__stage" initial={reducedMotion?false:{opacity:.18,x:-8}} animate={active||reducedMotion?{opacity:1,x:0}:{opacity:.18,x:-8}} transition={{delay:index*.13,duration:.32}}><strong>{title}</strong><small>{detail}</small></motion.div>)}</div>
      <div className="config-runtime__bridge"><svg viewBox="0 0 20 100" preserveAspectRatio="none" aria-hidden="true"><PathFollower d="M10 5 V95" active={active} cycle={cycle} duration={1200} delay={620} reducedMotion={reducedMotion} pathClassName="event-path" packetClassName="path-packet" draw /></svg><motion.b animate={{opacity:active||reducedMotion?1:0}} className="technical-label">PREPARE / EXECUTE →</motion.b></div>
      <div className="config-runtime__column"><span className="technical-label">RUNTIME</span>{runtime.map(([title,detail],index)=><motion.div key={`${cycle}-r-${title}`} className="config-runtime__stage" initial={reducedMotion?false:{opacity:.12,x:8}} animate={active||reducedMotion?{opacity:1,x:0}:{opacity:.12,x:8}} transition={{delay:.72+index*.17,duration:.32}}><strong>{title}</strong><small>{detail}</small></motion.div>)}</div>
    </>}
  </ReplayOnFocus>;
}

export function VariablePropagation() {
  return <ReplayOnFocus className="variable-propagation" enterThreshold={0.36} exitThreshold={0.08}>
    {({active,cycle,reducedMotion}) => <>
      <div className="variable-source"><span className="technical-label">INCOMING REQUEST</span><code>missionId = ABC-123</code></div>
      <motion.div key={`token-${cycle}`} className="variable-token" initial={reducedMotion?false:{opacity:0,y:-14}} animate={active||reducedMotion?{opacity:1,y:0}:{opacity:0,y:-14}} transition={{duration:.42}}>$missionId</motion.div>
      <div className="variable-branches">{[["ACK payload","0ms"],["STARTED callback","+4s"],["COMPLETED callback","+8s"]].map(([label,time],index)=><motion.div key={`${cycle}-${label}`} initial={reducedMotion?false:{opacity:.16,x:-12}} animate={active||reducedMotion?{opacity:1,x:0}:{opacity:.16,x:-12}} transition={{duration:.38,delay:.42+index*.3}}><svg className="variable-branch-svg" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><PathFollower d="M0 6 H100" active={active} cycle={cycle+index} duration={520} delay={620+index*300} reducedMotion={reducedMotion}/></svg><TimestampLabel>{time}</TimestampLabel><strong>{label}</strong></motion.div>)}</div>
    </>}
  </ReplayOnFocus>;
}

function CancelSequence({active,cycle,reducedMotion}:{active:boolean;cycle:number;reducedMotion:boolean}) {
  const mobile = useMediaQuery("(max-width: 767px)");
  const [cancelled,setCancelled]=useState(reducedMotion);
  useEffect(()=>setCancelled(reducedMotion),[active,cycle,reducedMotion]);
  return <>
    <div className="dependent-run"><div className="technical-label">CREATE MISSION</div><SystemNode active>RUN #42</SystemNode><code>missionId = ABC</code><div className="pending-events"><span>✓ ACCEPTED</span><span>○ scheduled STARTED</span><motion.span animate={{opacity:cancelled||reducedMotion?.38:1,color:cancelled||reducedMotion?"#E26D6D":"#A6B0AE",textDecoration:cancelled||reducedMotion?"line-through":"none"}}>○ scheduled COMPLETED {cancelled||reducedMotion?"→ × CANCELLED":""}</motion.span></div></div>
    <div className="cancel-transit"><span className="technical-label">CANCEL REQUEST</span><svg viewBox={mobile?"0 0 20 100":"0 0 100 20"} preserveAspectRatio="none" aria-hidden="true"><PathFollower d={mobile?"M10 0 V100":"M0 10 H100"} active={active&&!cancelled} cycle={cycle} duration={760} delay={520} arrivalHold={110} reducedMotion={reducedMotion} pathClassName="event-path" packetClassName="path-packet" onArrive={()=>setCancelled(true)}/></svg></div>
    <div className="cancel-steps">{["lookup RUN #42","reuse context","cancel scheduled work"].map((step,index)=><motion.div key={`${cycle}-${step}`} animate={{opacity:cancelled||reducedMotion?1:.35}}><span>{index+1}</span>{step}</motion.div>)}</div>
  </>;
}
export function DependentCancelFlow() {
  return <ReplayOnFocus className="dependent-flow" enterThreshold={0.32} exitThreshold={0.08}>{(state)=><CancelSequence {...state}/>}</ReplayOnFocus>;
}

type Mode = "happy"|"cancel"|"failure";
type Failure = "delay"|"drop"|"duplicate"|"invalid";
const failureSteps: Record<Failure,string[]> = { delay:["ACK","WAITING…","STARTED","COMPLETED"], drop:["ACK","STARTED","DROP"], duplicate:["ACK","STARTED","STARTED COPY","COMPLETED"], invalid:["ACK","INVALID PAYLOAD"] };

export function AsyncModeExplorer() {
  const [mode,setMode] = useState<Mode>("happy");
  const [failure,setFailure] = useState<Failure>("drop");
  const scenarioKey = `${mode}-${failure}`;
  const steps = mode === "cancel" ? ["ACK","ACCEPTED","CANCEL","COMPLETED"] : mode === "failure" ? failureSteps[failure] : ["ACK","ACCEPTED","STARTED","COMPLETED"];
  return <ReplayOnFocus className="mode-explorer" enterThreshold={0.32} exitThreshold={0.08}>{({active:focused,cycle,reducedMotion}) => <>
    <div className="mode-tabs" role="tablist" aria-label="AsyncSim scenario"><button type="button" role="tab" aria-selected={mode==="happy"} className={mode==="happy"?"is-active":""} onClick={()=>setMode("happy")}>HAPPY PATH</button><button type="button" role="tab" aria-selected={mode==="cancel"} className={mode==="cancel"?"is-active":""} onClick={()=>setMode("cancel")}>CANCEL</button><button type="button" role="tab" aria-selected={mode==="failure"} className={mode==="failure"?"is-active":""} onClick={()=>setMode("failure")}>FAILURE</button></div>
    {mode==="failure"&&<div className="failure-tabs" role="group" aria-label="Failure scenario">{(["delay","drop","duplicate","invalid"] as Failure[]).map(item=><button type="button" key={item} aria-pressed={failure===item} onClick={()=>setFailure(item)} className={failure===item?"is-active":""}>{item.toUpperCase()}</button>)}</div>}
    <AnimatePresence mode="wait"><motion.div key={`${scenarioKey}-${cycle}`} className={`mode-timeline mode-timeline--${failure}`} initial={reducedMotion?false:{opacity:.18}} animate={focused||reducedMotion?{opacity:1}:{opacity:.18}} exit={{opacity:0}} transition={{duration:.26}}>{steps.map((step,index)=><motion.div key={`${step}-${index}`} className={(mode==="cancel"&&step==="COMPLETED")||step==="DROP"||step==="INVALID PAYLOAD"?"is-failed":""} initial={reducedMotion?false:{opacity:.2,y:6}} animate={focused||reducedMotion?{opacity:1,y:0}:{opacity:.2,y:6}} transition={{delay:focused?index*.24:0}}><span className="mode-line"/>{step==="DROP"||step==="INVALID PAYLOAD"||(mode==="cancel"&&step==="COMPLETED")?<FailureMarker/>:<span className="mode-dot"/>}<strong>{mode==="cancel"&&step==="COMPLETED"?"× CANCELLED":step}</strong>{failure==="delay"&&step==="WAITING…"&&<motion.span className="failure-wait" animate={focused&&!reducedMotion?{opacity:[.35,1,.35]}:{opacity:.35}} transition={{duration:1.1,repeat:focused&&!reducedMotion?Infinity:0}}/>}{failure==="duplicate"&&step==="STARTED COPY"&&<span className="technical-label">DUPLICATED</span>}</motion.div>)}</motion.div></AnimatePresence>
  </>}</ReplayOnFocus>;
}
export function SchedulingDecisionVisual() {
  return <ReplayOnFocus className="scheduling-visual" enterThreshold={0.34} exitThreshold={0.08}>{({active,cycle,reducedMotion}) => <>
    <div className="requirements-grid">{["configurable delays","multiple pending events","async execution","cancellation"].map((item,index)=><motion.span key={`${cycle}-${item}`} initial={reducedMotion?false:{opacity:.2,y:6}} animate={active||reducedMotion?{opacity:1,y:0}:{opacity:.2,y:6}} transition={{delay:index*.1}}>{item}</motion.span>)}</div><motion.div className="decision-arrow" animate={{opacity:active||reducedMotion?1:.2}}>↓</motion.div><motion.div initial={reducedMotion?false:{scale:.96,opacity:.3}} animate={active||reducedMotion?{scale:1,opacity:1}:{scale:.96,opacity:.3}} transition={{delay:.44}}><SystemNode active>ScheduledExecutorService</SystemNode></motion.div><div className="decision-arrow">↓</div><motion.div className="not-chosen" initial={reducedMotion?false:{opacity:.2}} animate={active||reducedMotion?{opacity:1}:{opacity:.2}} transition={{delay:.66}}><span className="technical-label">WHY NOT KAFKA / QUARTZ?</span><p>AsyncSim V1 is a local simulation tool. Persistent distributed scheduling would increase setup and infrastructure without being required for the initial use case.</p><small className="technical-label">IN-PROCESS SCHEDULING ≠ DURABLE RESTART RECOVERY</small></motion.div>
  </>}</ReplayOnFocus>;
}

type Protocol = "HTTP CALLBACK" | "STOMP" | "WAMP";
const PROTOCOLS: Protocol[] = ["HTTP CALLBACK", "STOMP", "WAMP"];

function ProtocolFanoutSequence({ focused, cycle, reducedMotion }: { focused: boolean; cycle: number; reducedMotion: boolean }) {
  const [activeProtocol, setActiveProtocol] = useState<Protocol | null>(null);
  const [arrivedProtocol, setArrivedProtocol] = useState<Protocol | null>(null);
  const [routeCycle, setRouteCycle] = useState(0);
  const autoRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current != null) window.clearTimeout(timerRef.current);
    timerRef.current = null;
  };

  useEffect(() => {
    clearTimer();
    if (reducedMotion) {
      autoRef.current = false;
      setActiveProtocol(null);
      setArrivedProtocol(null);
      return;
    }
    if (!focused) {
      autoRef.current = false;
      setActiveProtocol(null);
      setArrivedProtocol(null);
      return;
    }
    autoRef.current = true;
    setArrivedProtocol(null);
    setActiveProtocol(PROTOCOLS[0]);
    setRouteCycle((value) => value + 1);
    return clearTimer;
  }, [focused, cycle, reducedMotion]);

  const playManual = (protocol: Protocol) => {
    clearTimer();
    autoRef.current = false;
    setArrivedProtocol(null);
    setActiveProtocol(protocol);
    setRouteCycle((value) => value + 1);
  };

  const handleArrival = (protocol: Protocol) => {
    setArrivedProtocol(protocol);
    const index = PROTOCOLS.indexOf(protocol);
    if (!autoRef.current) {
      timerRef.current = window.setTimeout(() => setActiveProtocol(null), 140);
      return;
    }
    if (index >= PROTOCOLS.length - 1) {
      autoRef.current = false;
      timerRef.current = window.setTimeout(() => setActiveProtocol(null), 140);
      return;
    }
    timerRef.current = window.setTimeout(() => {
      setArrivedProtocol(null);
      setActiveProtocol(PROTOCOLS[index + 1]);
      setRouteCycle((value) => value + 1);
    }, 250);
  };

  return <><SystemNode active>ASYNCSIM</SystemNode><div className="protocol-routes">{PROTOCOLS.map((protocol,index) => {
    const travelling = focused && !reducedMotion && activeProtocol === protocol;
    const arrived = reducedMotion || arrivedProtocol === protocol;
    return <button type="button" key={protocol} aria-pressed={arrived || activeProtocol===protocol} className={`${travelling ? "is-routing" : ""} ${arrived ? "is-active" : ""}`.trim()} onMouseEnter={()=>playManual(protocol)} onFocus={()=>playManual(protocol)} onClick={()=>playManual(protocol)}>
      <svg className="protocol-route-svg" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><PathFollower d="M0 6 H100" active={travelling} cycle={cycle*100 + routeCycle*10 + index} duration={700} arrivalHold={90} reducedMotion={reducedMotion} revealed={reducedMotion || arrived} pathClassName="protocol-route-path" packetClassName="path-packet" onArrive={()=>handleArrival(protocol)}/></svg>
      <ProtocolLabel>{protocol}</ProtocolLabel><small>{index===0?"Webhook delivery":index===1?"WebSocket/STOMP event":"Basic WAMP v2 pub/sub"}</small>
    </button>;
  })}</div></>;
}

export function ProtocolFanout() {
  return <ReplayOnFocus className="protocol-fanout" enterThreshold={0.34} exitThreshold={0.08}>{({active:focused,cycle,reducedMotion}) => <ProtocolFanoutSequence focused={focused} cycle={cycle} reducedMotion={reducedMotion}/>}</ReplayOnFocus>;
}
