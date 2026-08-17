import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { DataStoreNode, FailureMarker, SuccessMarker, SystemNode } from "@/components/TechnicalPrimitives";
import { ReplayOnFocus } from "@/components/motion/SystemMotion";
import { PathFollower } from "@/components/motion/PathFollower";
import { anchors, boxStyle, type DiagramBox } from "@/components/visuals/diagramGeometry";

type TrackerMode = "normal" | "unavailable";

const ERROR_HERO_GEOMETRY = {
  exception: { cx: 50, cy: 8, width: 24, height: 10 },
  capture: { cx: 23, cy: 38, width: 30, height: 12 },
  rethrow: { cx: 77, cy: 38, width: 30, height: 12 },
  build: { cx: 23, cy: 58, width: 28, height: 10 },
  webclient: { cx: 23, cy: 75, width: 28, height: 10 },
  backend: { cx: 23, cy: 92, width: 30, height: 10 },
  caller: { cx: 77, cy: 67, width: 28, height: 10 },
} satisfies Record<string, DiagramBox>;
const ERROR_HERO_PATHS = (() => {
  const e = anchors(ERROR_HERO_GEOMETRY.exception).bottom;
  const captureTop = anchors(ERROR_HERO_GEOMETRY.capture).top;
  const rethrowTop = anchors(ERROR_HERO_GEOMETRY.rethrow).top;
  const captureBottom = anchors(ERROR_HERO_GEOMETRY.capture).bottom;
  const buildTop = anchors(ERROR_HERO_GEOMETRY.build).top;
  const buildBottom = anchors(ERROR_HERO_GEOMETRY.build).bottom;
  const webTop = anchors(ERROR_HERO_GEOMETRY.webclient).top;
  const webBottom = anchors(ERROR_HERO_GEOMETRY.webclient).bottom;
  const backendTop = anchors(ERROR_HERO_GEOMETRY.backend).top;
  const rethrowBottom = anchors(ERROR_HERO_GEOMETRY.rethrow).bottom;
  const callerTop = anchors(ERROR_HERO_GEOMETRY.caller).top;
  return {
    capture: `M${e.x} ${e.y} L${captureTop.x} ${captureTop.y}`,
    rethrow: `M${e.x} ${e.y} L${rethrowTop.x} ${rethrowTop.y}`,
    captureBuild: `M${captureBottom.x} ${captureBottom.y} V${buildTop.y}`,
    buildWeb: `M${buildBottom.x} ${buildBottom.y} V${webTop.y}`,
    webBackend: `M${webBottom.x} ${webBottom.y} V${backendTop.y}`,
    rethrowCaller: `M${rethrowBottom.x} ${rethrowBottom.y} V${callerTop.y}`,
  };
})();

function ErrorHeroSequence({active,cycle,reducedMotion}:{active:boolean;cycle:number;reducedMotion:boolean}) {
  const [capture,setCapture]=useState(reducedMotion);
  const [rethrow,setRethrow]=useState(reducedMotion);
  const [build,setBuild]=useState(reducedMotion);
  const [webclient,setWebclient]=useState(reducedMotion);
  const [backend,setBackend]=useState(reducedMotion);
  const [caller,setCaller]=useState(reducedMotion);
  useEffect(()=>{setCapture(reducedMotion);setRethrow(reducedMotion);setBuild(reducedMotion);setWebclient(reducedMotion);setBackend(reducedMotion);setCaller(reducedMotion)},[active,cycle,reducedMotion]);
  return <>
    <motion.div animate={{opacity:active||reducedMotion?1:.2}} className="technical-label">METHOD EXECUTING</motion.div>
    <span className="connector-vertical"/>
    <motion.div animate={{opacity:active||reducedMotion?1:.25}} className="technical-label">@TrackErrors</motion.div>
    <span className="connector-vertical"/>
    <motion.div animate={{opacity:active||reducedMotion?1:.3}}><SystemNode active size="wide" wrap>AOP AROUND ADVICE</SystemNode></motion.div>
    <span className="connector-vertical"/>
    <SystemNode>ORIGINAL METHOD</SystemNode>
    <motion.div className="error-hero-exception technical-label" animate={{opacity:active||reducedMotion?1:0}}>EXCEPTION THROWN</motion.div>
    <div className="error-hero-fork-v2 error-hero-fork-v3">
      <div className="error-fork-source" style={boxStyle(ERROR_HERO_GEOMETRY.exception)}><SystemNode active={active||reducedMotion}>EXCEPTION</SystemNode></div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <PathFollower d={ERROR_HERO_PATHS.capture} active={active&&!capture} cycle={cycle} duration={900} delay={720} arrivalHold={110} reducedMotion={reducedMotion} pathClassName="error-fork-path" packetClassName="path-packet" draw revealed={capture} onArrive={()=>setCapture(true)}/>
        <PathFollower d={ERROR_HERO_PATHS.rethrow} active={active&&!rethrow} cycle={cycle+1} duration={560} delay={720} arrivalHold={110} reducedMotion={reducedMotion} pathClassName="error-fork-path" packetClassName="path-packet" draw revealed={rethrow} onArrive={()=>setRethrow(true)}/>
        <PathFollower d={ERROR_HERO_PATHS.rethrowCaller} active={active&&rethrow&&!caller} cycle={cycle+2} duration={430} delay={100} arrivalHold={90} reducedMotion={reducedMotion} pathClassName="error-fork-path" packetClassName="path-packet" draw revealed={caller} onArrive={()=>setCaller(true)}/>
        <PathFollower d={ERROR_HERO_PATHS.captureBuild} active={active&&capture&&!build} cycle={cycle+3} duration={380} delay={120} arrivalHold={90} reducedMotion={reducedMotion} pathClassName="error-fork-path" packetClassName="path-packet" draw revealed={build} onArrive={()=>setBuild(true)}/>
        <PathFollower d={ERROR_HERO_PATHS.buildWeb} active={active&&build&&!webclient} cycle={cycle+4} duration={400} delay={90} arrivalHold={90} reducedMotion={reducedMotion} pathClassName="error-fork-path" packetClassName="path-packet" draw revealed={webclient} onArrive={()=>setWebclient(true)}/>
        <PathFollower d={ERROR_HERO_PATHS.webBackend} active={active&&webclient&&!backend} cycle={cycle+5} duration={430} delay={90} arrivalHold={110} reducedMotion={reducedMotion} pathClassName="error-fork-path" packetClassName="path-packet" draw revealed={backend} onArrive={()=>setBackend(true)}/>
      </svg>
      <div className="error-fork-node error-fork-node--capture" style={boxStyle(ERROR_HERO_GEOMETRY.capture)}><SystemNode active={capture||reducedMotion}>CAPTURE</SystemNode></div>
      <div className="error-fork-node error-fork-node--rethrow" style={boxStyle(ERROR_HERO_GEOMETRY.rethrow)}><SystemNode active={rethrow||reducedMotion}>RETHROW</SystemNode></div>
      <div className="error-fork-step error-fork-step--build" style={boxStyle(ERROR_HERO_GEOMETRY.build)} data-reached={build||reducedMotion}><span>BUILD EVENT</span></div>
      <div className="error-fork-step error-fork-step--web" style={boxStyle(ERROR_HERO_GEOMETRY.webclient)} data-reached={webclient||reducedMotion}><span>WEBCLIENT</span></div>
      <div className="error-fork-step error-fork-step--backend" style={boxStyle(ERROR_HERO_GEOMETRY.backend)} data-reached={backend||reducedMotion}><span>BACKEND</span></div>
      <div className="error-fork-step error-fork-step--caller" style={boxStyle(ERROR_HERO_GEOMETRY.caller)} data-reached={caller||reducedMotion}><span>CALLER</span></div>
    </div>
  </>;
}

export function ErrorHeroFlow() {
  return <ReplayOnFocus className="error-hero-flow error-hero-flow--deep" enterThreshold={0.32} exitThreshold={0.08}>{(state)=><ErrorHeroSequence {...state}/>}</ReplayOnFocus>;
}

export function BeforeAfterInstrumentation() {
  return <ReplayOnFocus className="instrumentation-compare" enterThreshold={0.35} exitThreshold={0.08}>{({active,cycle,reducedMotion}) => <><motion.div initial={reducedMotion?false:{opacity:.2,x:-8}} animate={active||reducedMotion?{opacity:1,x:0}:{opacity:.2,x:-8}}><span className="technical-label">WITHOUT SDK</span>{["method A","method B","method C"].map((method,index)=><motion.div className="code-block-mini" key={`${cycle}-${method}`} initial={reducedMotion?false:{opacity:.2}} animate={active||reducedMotion?{opacity:1}:{opacity:.2}} transition={{delay:index*.12}}><strong>{method}</strong><code>try / catch / report</code></motion.div>)}</motion.div><motion.div className="instrumentation-arrow" animate={{opacity:active||reducedMotion?1:.2,x:active||reducedMotion?[0,4,0]:0}} transition={{duration:.7,delay:.48}}>→</motion.div><motion.div initial={reducedMotion?false:{opacity:.2,x:8}} animate={active||reducedMotion?{opacity:1,x:0}:{opacity:.2,x:8}} transition={{delay:.55}}><span className="technical-label">WITH SDK</span><div className="annotation-code"><code>@TrackErrors</code><strong>businessMethod()</strong></div><p>One cross-cutting boundary observes failures consistently.</p></motion.div></>}</ReplayOnFocus>;
}

type InstrumentState = { track:boolean; aop:boolean; exception:boolean; capture:boolean; rethrow:boolean; asyncHttp:boolean; backend:boolean; mongo:boolean; caller:boolean };
const INSTRUMENT_GEOMETRY = {
  app: { cx:50, cy:8, width:24, height:8 },
  track: { cx:50, cy:21, width:24, height:8 },
  aop: { cx:50, cy:34, width:27, height:8 },
  exception: { cx:50, cy:47, width:24, height:8 },
  capture: { cx:28, cy:62, width:26, height:8 },
  rethrow: { cx:72, cy:62, width:24, height:8 },
  http: { cx:28, cy:73, width:25, height:8 },
  backend: { cx:28, cy:84, width:31, height:8 },
  mongo: { cx:28, cy:95, width:30, height:8 },
  caller: { cx:72, cy:78, width:24, height:8 },
} satisfies Record<string, DiagramBox>;
const between = (from:DiagramBox,to:DiagramBox) => {
  const a=anchors(from).bottom; const b=anchors(to).top; return `M${a.x} ${a.y} V${b.y}`;
};
const diagonal = (from:DiagramBox,to:DiagramBox) => {
  const a=anchors(from).bottom; const b=anchors(to).top; return `M${a.x} ${a.y} L${b.x} ${b.y}`;
};
const INSTRUMENT_PATHS = {
  appTrack: between(INSTRUMENT_GEOMETRY.app,INSTRUMENT_GEOMETRY.track),
  trackAop: between(INSTRUMENT_GEOMETRY.track,INSTRUMENT_GEOMETRY.aop),
  aopException: between(INSTRUMENT_GEOMETRY.aop,INSTRUMENT_GEOMETRY.exception),
  exceptionCapture: diagonal(INSTRUMENT_GEOMETRY.exception,INSTRUMENT_GEOMETRY.capture),
  exceptionRethrow: diagonal(INSTRUMENT_GEOMETRY.exception,INSTRUMENT_GEOMETRY.rethrow),
  captureHttp: between(INSTRUMENT_GEOMETRY.capture,INSTRUMENT_GEOMETRY.http),
  httpBackend: between(INSTRUMENT_GEOMETRY.http,INSTRUMENT_GEOMETRY.backend),
  backendMongo: between(INSTRUMENT_GEOMETRY.backend,INSTRUMENT_GEOMETRY.mongo),
  rethrowCaller: between(INSTRUMENT_GEOMETRY.rethrow,INSTRUMENT_GEOMETRY.caller),
};
function InstrumentSequence({active,cycle,reducedMotion}:{active:boolean;cycle:number;reducedMotion:boolean}) {
  const finalState:InstrumentState={track:true,aop:true,exception:true,capture:true,rethrow:true,asyncHttp:true,backend:true,mongo:true,caller:true};
  const [s,setS]=useState<InstrumentState>(reducedMotion?finalState:{track:false,aop:false,exception:false,capture:false,rethrow:false,asyncHttp:false,backend:false,mongo:false,caller:false});
  const mark=(key:keyof InstrumentState)=>setS((prev)=>({...prev,[key]:true}));
  useEffect(()=>setS(reducedMotion?finalState:{track:false,aop:false,exception:false,capture:false,rethrow:false,asyncHttp:false,backend:false,mongo:false,caller:false}),[active,cycle,reducedMotion]);
  const on=active||reducedMotion;
  return <div className="instrumentation-system-v2 instrumentation-system-v3">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <PathFollower d={INSTRUMENT_PATHS.appTrack} active={on&&!s.track} cycle={cycle} duration={350} delay={120} arrivalHold={90} reducedMotion={reducedMotion} onArrive={()=>mark("track")}/>
      <PathFollower d={INSTRUMENT_PATHS.trackAop} active={on&&s.track&&!s.aop} cycle={cycle+1} duration={350} delay={90} arrivalHold={90} reducedMotion={reducedMotion} onArrive={()=>mark("aop")}/>
      <PathFollower d={INSTRUMENT_PATHS.aopException} active={on&&s.aop&&!s.exception} cycle={cycle+2} duration={350} delay={90} arrivalHold={100} reducedMotion={reducedMotion} onArrive={()=>mark("exception")}/>
      <PathFollower d={INSTRUMENT_PATHS.exceptionCapture} active={on&&s.exception&&!s.capture} cycle={cycle+3} duration={760} delay={110} arrivalHold={100} reducedMotion={reducedMotion} pathClassName="error-fork-path" onArrive={()=>mark("capture")}/>
      <PathFollower d={INSTRUMENT_PATHS.exceptionRethrow} active={on&&s.exception&&!s.rethrow} cycle={cycle+4} duration={520} delay={110} arrivalHold={100} reducedMotion={reducedMotion} pathClassName="error-fork-path" onArrive={()=>mark("rethrow")}/>
      <PathFollower d={INSTRUMENT_PATHS.captureHttp} active={on&&s.capture&&!s.asyncHttp} cycle={cycle+5} duration={350} delay={100} arrivalHold={90} reducedMotion={reducedMotion} onArrive={()=>mark("asyncHttp")}/>
      <PathFollower d={INSTRUMENT_PATHS.httpBackend} active={on&&s.asyncHttp&&!s.backend} cycle={cycle+6} duration={420} delay={100} arrivalHold={90} reducedMotion={reducedMotion} onArrive={()=>mark("backend")}/>
      <PathFollower d={INSTRUMENT_PATHS.backendMongo} active={on&&s.backend&&!s.mongo} cycle={cycle+7} duration={430} delay={110} arrivalHold={110} reducedMotion={reducedMotion} onArrive={()=>mark("mongo")}/>
      <PathFollower d={INSTRUMENT_PATHS.rethrowCaller} active={on&&s.rethrow&&!s.caller} cycle={cycle+8} duration={420} delay={90} arrivalHold={100} reducedMotion={reducedMotion} onArrive={()=>mark("caller")}/>
    </svg>
    <div className="instrument-node" style={boxStyle(INSTRUMENT_GEOMETRY.app)}><SystemNode active>JAVA APPLICATION</SystemNode></div>
    <div className="instrument-node" style={boxStyle(INSTRUMENT_GEOMETRY.track)}><SystemNode active={s.track}>@TrackErrors</SystemNode></div>
    <div className="instrument-node" style={boxStyle(INSTRUMENT_GEOMETRY.aop)}><SystemNode active={s.aop}>AOP INTERCEPTOR</SystemNode></div>
    <div className="instrument-node" style={boxStyle(INSTRUMENT_GEOMETRY.exception)}><SystemNode active={s.exception}>EXCEPTION</SystemNode></div>
    <div className="instrument-node" style={boxStyle(INSTRUMENT_GEOMETRY.capture)}><SystemNode active={s.capture}>CAPTURE EVENT</SystemNode></div>
    <div className="instrument-node" style={boxStyle(INSTRUMENT_GEOMETRY.rethrow)}><SystemNode active={s.rethrow}>RETHROW</SystemNode></div>
    <div className="instrument-node" style={boxStyle(INSTRUMENT_GEOMETRY.http)}><SystemNode active={s.asyncHttp}>ASYNC HTTP</SystemNode></div>
    <div className="instrument-node" style={boxStyle(INSTRUMENT_GEOMETRY.backend)}><SystemNode active={s.backend}>SPRING BOOT BACKEND</SystemNode></div>
    <div className="instrument-node" style={boxStyle(INSTRUMENT_GEOMETRY.mongo)}><DataStoreNode label="MONGODB" detail="error records" active={s.mongo} persisted={s.mongo}/></div>
    <div className="instrument-node" style={boxStyle(INSTRUMENT_GEOMETRY.caller)}><SystemNode active={s.caller}>CALLER</SystemNode></div>
  </div>;
}

export function InstrumentationArchitecture() {
  return <ReplayOnFocus className="instrumentation-architecture instrumentation-architecture--v2" enterThreshold={0.3} exitThreshold={0.08}>{(state)=><InstrumentSequence {...state}/>}</ReplayOnFocus>;
}

function SubmissionSequence({active,cycle,reducedMotion,mode}:{active:boolean;cycle:number;reducedMotion:boolean;mode:TrackerMode}) {
  const [trackingArrived,setTrackingArrived]=useState(reducedMotion);
  useEffect(()=>setTrackingArrived(reducedMotion),[active,cycle,reducedMotion,mode]);
  return <motion.div key={`${mode}-${cycle}`} className="async-submission__branches" initial={{opacity:.35}} animate={{opacity:1}}>
    <div><span className="technical-label">CALLER PATH</span><strong>Rethrow original exception</strong><small>application semantics continue normally</small><SuccessMarker/></div>
    <div className="tracking-card"><span className="technical-label">TRACKING PATH</span><strong>WebClient submission</strong><small>{mode==="normal"?"best-effort event reaches backend":"tracking backend unavailable — event may be lost"}</small><svg className="submission-route-svg" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><PathFollower d="M0 6 H100" active={active&&!trackingArrived} cycle={cycle} duration={760} delay={300} reducedMotion={reducedMotion} onArrive={()=>setTrackingArrived(true)}/></svg>{trackingArrived||reducedMotion ? mode==="normal"?<SuccessMarker/>:<FailureMarker/> : null}</div>
  </motion.div>;
}
export function AsyncSubmissionFlow() {
  const [mode,setMode] = useState<TrackerMode>("normal");
  return <ReplayOnFocus className="async-submission" enterThreshold={0.34} exitThreshold={0.08}>{({active,cycle,reducedMotion}) => <>
    <div className="tracker-mode-tabs mode-tabs" role="tablist" aria-label="Tracker availability scenario"><button type="button" role="tab" aria-selected={mode==="normal"} className={mode==="normal"?"is-active":""} onClick={()=>setMode("normal")}>NORMAL</button><button type="button" role="tab" aria-selected={mode==="unavailable"} className={mode==="unavailable"?"is-active":""} onClick={()=>setMode("unavailable")}>TRACKER UNAVAILABLE</button></div>
    <div className="async-submission__source"><SystemNode active>BUSINESS FAILURE</SystemNode></div>
    <AnimatePresence mode="wait"><SubmissionSequence active={active} cycle={cycle} reducedMotion={reducedMotion} mode={mode}/></AnimatePresence>
    {mode==="unavailable"&&<motion.p className="tracker-unavailable-note technical-label" initial={{opacity:0}} animate={{opacity:1}}>MONITORING FAILED · BUSINESS EXCEPTION STILL PROPAGATED</motion.p>}
  </>}</ReplayOnFocus>;
}

export function DiagnosticEvent() {
  const [expanded,setExpanded] = useState(false);
  return <ReplayOnFocus className="diagnostic-event" enterThreshold={0.34} exitThreshold={0.08}>{({active,cycle,reducedMotion}) => <>{[["SERVICE","order-service"],["CLASS","OrderService"],["METHOD","createOrder"],["EXCEPTION","IllegalStateException"],["MESSAGE","..."],["TIMESTAMP","..."]].map(([label,value],index)=><motion.div key={`${cycle}-${label}`} className="diagnostic-row" initial={reducedMotion?false:{opacity:.18,x:-6}} animate={active||reducedMotion?{opacity:1,x:0}:{opacity:.18,x:-6}} transition={{delay:index*.1}}><span>{label}</span><strong>{value}</strong></motion.div>)}<button type="button" className="diagnostic-stack-toggle" onClick={()=>setExpanded(v=>!v)} aria-expanded={expanded}>STACK TRACE {expanded?"−":"+"}</button>{expanded&&<pre>java.lang.IllegalStateException: ...{"\n"}  at OrderService.createOrder(...) {"\n"}  at ...</pre>}</>}</ReplayOnFocus>;
}
