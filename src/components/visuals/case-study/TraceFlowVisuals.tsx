import { useEffect, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { DataStoreNode, FailureMarker, SuccessMarker, SystemNode, TimestampLabel } from "@/components/TechnicalPrimitives";
import { ReplayOnFocus } from "@/components/motion/SystemMotion";
import { PathFollower } from "@/components/motion/PathFollower";
import { useReplayOnFocus } from "@/motion/useReplayOnFocus";
import { SYSTEM_EASE } from "@/motion/animationTimings";
import { boxStyle, orthogonalFromPointToTop, type DiagramBox, verticalConnector, verticalToPoint } from "@/components/visuals/diagramGeometry";

const ease = SYSTEM_EASE;
const TRACE_TOPOLOGY = {
  api: { cx: 50, cy: 14, width: 22, height: 10 },
  order: { cx: 50, cy: 43, width: 22, height: 10 },
  inventory: { cx: 25, cy: 79, width: 27, height: 10 },
  payment: { cx: 75, cy: 79, width: 27, height: 10 },
} satisfies Record<string, DiagramBox>;
const TRACE_BRANCH_Y = 61;
const TRACE_PATHS = {
  apiOrder: verticalConnector(TRACE_TOPOLOGY.api, TRACE_TOPOLOGY.order),
  orderFork: verticalToPoint(TRACE_TOPOLOGY.order, TRACE_BRANCH_Y),
  forkInventory: orthogonalFromPointToTop({ x: TRACE_TOPOLOGY.order.cx, y: TRACE_BRANCH_Y }, TRACE_TOPOLOGY.inventory),
  forkPayment: orthogonalFromPointToTop({ x: TRACE_TOPOLOGY.order.cx, y: TRACE_BRANCH_Y }, TRACE_TOPOLOGY.payment),
};
const topologyNodes = [
  { key: "api", label: "API", box: TRACE_TOPOLOGY.api, failed: false },
  { key: "order", label: "ORDER", box: TRACE_TOPOLOGY.order, failed: false },
  { key: "inventory", label: "INVENTORY", box: TRACE_TOPOLOGY.inventory, failed: false },
  { key: "payment", label: "PAYMENT", box: TRACE_TOPOLOGY.payment, failed: true },
] as const;

function TraceTopologySequence({active,cycle,reducedMotion}:{active:boolean;cycle:number;reducedMotion:boolean}) {
  const [order,setOrder]=useState(reducedMotion);
  const [fork,setFork]=useState(reducedMotion);
  const [inventory,setInventory]=useState(reducedMotion);
  const [payment,setPayment]=useState(reducedMotion);
  useEffect(()=>{setOrder(reducedMotion);setFork(reducedMotion);setInventory(reducedMotion);setPayment(reducedMotion)},[active,cycle,reducedMotion]);
  return <>
    <svg className="trace-topology-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <PathFollower d={TRACE_PATHS.apiOrder} active={active&&!order} cycle={cycle} duration={680} delay={220} arrivalHold={100} reducedMotion={reducedMotion} pathClassName="trace-topology-path" packetClassName="path-packet" packetLabel="8F3" draw revealed={order} onArrive={()=>setOrder(true)}/>
      <PathFollower d={TRACE_PATHS.orderFork} active={active&&order&&!fork} cycle={cycle+1} duration={360} delay={110} arrivalHold={100} reducedMotion={reducedMotion} pathClassName="trace-topology-path" packetClassName="path-packet" packetLabel="8F3" draw revealed={fork} onArrive={()=>setFork(true)}/>
      <PathFollower d={TRACE_PATHS.forkInventory} active={active&&fork&&!inventory} cycle={cycle+2} duration={760} delay={110} arrivalHold={100} reducedMotion={reducedMotion} pathClassName="trace-topology-path" packetClassName="path-packet" packetLabel="8F3" draw revealed={inventory} onArrive={()=>setInventory(true)}/>
      <PathFollower d={TRACE_PATHS.forkPayment} active={active&&fork&&!payment} cycle={cycle+3} duration={920} delay={180} arrivalHold={100} reducedMotion={reducedMotion} pathClassName="trace-topology-path" packetClassName="path-packet" packetLabel="8F3" draw revealed={payment} onArrive={()=>setPayment(true)}/>
    </svg>
    {topologyNodes.map((node) => {
      const reached = reducedMotion || node.key==="api" || (node.key==="order"&&order) || (node.key==="inventory"&&inventory) || (node.key==="payment"&&payment);
      return <motion.div className={`trace-hero-node ${node.failed ? "is-failed" : ""}`} style={boxStyle(node.box)} key={`${cycle}-${node.label}`} animate={{opacity:reached?1:.28}} transition={{duration:.24}}>
        <SystemNode size={node.label.length > 7 ? "wide" : "standard"} active={reached && (node.key==="api" || node.key==="order" || node.key==="payment")}>{node.label}</SystemNode>
        {node.failed && payment && <motion.span initial={{opacity:0,scale:.7}} animate={{opacity:1,scale:1}} transition={{duration:.22}}><FailureMarker/></motion.span>}
      </motion.div>;
    })}
  </>;
}

export function TraceHeroGraph() {
  return <ReplayOnFocus className="trace-hero-graph" enterThreshold={0.3} exitThreshold={0.08}>{(state)=><TraceTopologySequence {...state}/>}</ReplayOnFocus>;
}

export function LogsVsTracing() {
  return <div className="logs-trace-compare"><div className="logs-side"><span className="technical-label">LOG SEARCH</span><code>service-a.log</code><code>service-b.log</code><code>service-c.log</code><p>correlation id? timestamps? request path?</p></div><div className="trace-side"><span className="technical-label">DISTRIBUTED TRACE</span><div className="trace-tree-mini"><span>API</span><i/><span>ORDER</span><div><b>INVENTORY</b><b className="is-error">PAYMENT ×</b></div></div><p>One trace supplies the relationships needed to reconstruct the request journey.</p></div></div>;
}

function TelemetrySequence({active,cycle,reducedMotion}:{active:boolean;cycle:number;reducedMotion:boolean}) {
  const stages = ["JVM SERVICE","OTel Java Agent","W3C Trace Context","OTLP HTTP / Protobuf","TraceFlow Collector","PostgreSQL","Query-Time Reconstruction","React Visualization"];
  const [reached,setReached]=useState(reducedMotion?stages.length-1:-1);
  useEffect(()=>setReached(reducedMotion?stages.length-1:-1),[active,cycle,reducedMotion]);
  return <>
    <svg className="telemetry-path-svg" viewBox="0 0 20 100" preserveAspectRatio="none" aria-hidden="true">
      <PathFollower d="M10 4 V96" active={active} cycle={cycle} duration={2850} delay={180} reducedMotion={reducedMotion} pathClassName="telemetry-path" packetClassName="path-packet" onStart={()=>setReached(0)} milestones={[.155,.293,.431,.569,.707,.845,.983].map((at,i)=>({at,onReach:()=>setReached((r)=>Math.max(r,i+1))}))}/>
    </svg>
    {stages.map((stage,index)=><motion.div key={`${cycle}-${stage}`} className={`telemetry-stage ${reached>=index?"is-reached":""}`} animate={{opacity:reached>=index||reducedMotion?1:.22,x:0}} transition={{duration:.22}}><span className="technical-label">{String(index+1).padStart(2,"0")}</span><strong>{stage}</strong>{stage==="OTel Java Agent"&&<small>zero-code JVM instrumentation</small>}{stage==="OTLP HTTP / Protobuf"&&<small>standard telemetry transport</small>}{stage==="PostgreSQL"&&reached>=index&&<small>PERSISTED</small>}{stage==="Query-Time Reconstruction"&&reached>=index&&<small>PROCESSING</small>}</motion.div>)}
  </>;
}
export function TelemetryPipeline() {
  return <ReplayOnFocus className="telemetry-pipeline" enterThreshold={0.28} exitThreshold={0.07}>{(state)=><TelemetrySequence {...state}/>}</ReplayOnFocus>;
}

function SpanPersistenceSequence({active,cycle,reducedMotion}:{active:boolean;cycle:number;reducedMotion:boolean}) {
  const [persisted,setPersisted]=useState(reducedMotion);
  useEffect(()=>setPersisted(reducedMotion),[active,cycle,reducedMotion]);
  return <>
    <div className="span-persistence-source"><span className="technical-label">OTLP / SPANS</span>{["span A","span B","span C"].map((span,index)=><motion.i key={`${cycle}-${span}`} animate={{opacity:active||reducedMotion?1:.18,x:0}} transition={{delay:index*.12}}>{span}</motion.i>)}</div>
    <svg className="span-persistence-svg" viewBox="0 0 100 16" preserveAspectRatio="none" aria-hidden="true"><PathFollower d="M0 8 H100" active={active&&!persisted} cycle={cycle} duration={760} delay={360} reducedMotion={reducedMotion} pathClassName="event-path" packetClassName="path-packet" draw revealed={persisted} onArrive={()=>setPersisted(true)}/></svg>
    <motion.div animate={{opacity:persisted||reducedMotion?1:.32,scale:persisted||reducedMotion?1:.98}}><DataStoreNode label="POSTGRESQL" detail="raw span records" active={persisted||reducedMotion} persisted={persisted||reducedMotion}/></motion.div>
    <motion.div className="span-persistence-query technical-label" animate={{opacity:persisted||reducedMotion?1:0,y:persisted||reducedMotion?0:6}}>QUERY → RECONSTRUCT</motion.div>
  </>;
}
export function SpanPersistenceFlow() {
  return <ReplayOnFocus className="span-persistence-flow" enterThreshold={0.34} exitThreshold={0.08}>{(state)=><SpanPersistenceSequence {...state}/>}</ReplayOnFocus>;
}

export function OtlpStructure() {
  return <ReplayOnFocus className="otlp-structure" enterThreshold={0.34} exitThreshold={0.08}>{({active,cycle,reducedMotion}) => <>{["ResourceSpans","ScopeSpans","Span[]"].map((item,index)=><motion.div key={`${cycle}-${item}`} style={{marginLeft:index*36}} initial={reducedMotion?false:{opacity:.16,x:-10}} animate={active||reducedMotion?{opacity:1,x:0}:{opacity:.16,x:-10}} transition={{delay:index*.22,duration:.36}}><span className="technical-label">{index===2?"traceId · spanId · parentSpanId · timestamps · status":"OTLP"}</span><strong>{item}</strong></motion.div>)}</>}</ReplayOnFocus>;
}

const rawSpans = [["A","—","gateway","OK"],["B","A","order","OK"],["C","B","inventory","OK"],["D","B","payment","ERROR"]] as const;
type ReconstructionPhase = "flat"|"tree"|"services";

const TRACE_TREE = {
  root: { cx: 50, cy: 14, width: 28, height: 12 },
  parent: { cx: 50, cy: 43, width: 28, height: 12 },
  leftChild: { cx: 27, cy: 80, width: 30, height: 12 },
  rightChild: { cx: 73, cy: 80, width: 30, height: 12 },
} satisfies Record<string, DiagramBox>;
const TRACE_TREE_BRANCH_Y = 62;
const TRACE_TREE_PATHS = {
  rootToParent: verticalConnector(TRACE_TREE.root, TRACE_TREE.parent),
  parentToBranch: verticalToPoint(TRACE_TREE.parent, TRACE_TREE_BRANCH_Y),
  branchToLeft: orthogonalFromPointToTop({ x: TRACE_TREE.parent.cx, y: TRACE_TREE_BRANCH_Y }, TRACE_TREE.leftChild),
  branchToRight: orthogonalFromPointToTop({ x: TRACE_TREE.parent.cx, y: TRACE_TREE_BRANCH_Y }, TRACE_TREE.rightChild),
};

function RelationshipGraph({ mode }: { mode: "relationships" | "services" }) {
  const services = mode === "services";
  const labels = services
    ? { root: "API", parent: "ORDER", leftChild: "INVENTORY", rightChild: "PAYMENT" }
    : { root: "A", parent: "B", leftChild: "C", rightChild: "D" };
  const entries = (Object.keys(TRACE_TREE) as Array<keyof typeof TRACE_TREE>).map((key) => ({
    key,
    box: TRACE_TREE[key],
    label: labels[key],
  }));

  const softEase = [0.22, 1, 0.36, 1] as const;

  return <div className={`relationship-graph ${services ? "relationship-graph--services" : ""}`}>
    <AnimatePresence>
      {services && (
        <motion.span
          key="trace-meta"
          className="trace-tree-meta technical-label"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: .24, ease: softEase }}
        >
          EXAMPLE TRACE · 8F3
        </motion.span>
      )}
    </AnimatePresence>

    <svg className="relationship-graph__svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <motion.path
        d={TRACE_TREE_PATHS.rootToParent}
        initial={{ pathLength: 0, opacity: .28 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: .48, delay: .12, ease: softEase }}
      />
      <motion.path
        d={TRACE_TREE_PATHS.parentToBranch}
        initial={{ pathLength: 0, opacity: .28 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: .34, delay: .48, ease: softEase }}
      />
      <motion.path
        d={TRACE_TREE_PATHS.branchToLeft}
        initial={{ pathLength: 0, opacity: .28 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: .48, delay: .72, ease: softEase }}
      />
      <motion.path
        d={TRACE_TREE_PATHS.branchToRight}
        initial={{ pathLength: 0, opacity: .28 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: .48, delay: .82, ease: softEase }}
      />
    </svg>

    <div className="relationship-graph__nodes" aria-hidden="true">
      {entries.map(({ key, box, label }, index) => (
        <motion.div
          key={key}
          className="relationship-node"
          style={boxStyle(box)}
          initial={{ opacity: index === 0 ? .55 : .18 }}
          animate={{ opacity: 1 }}
          transition={{ duration: .34, delay: index === 0 ? .06 : .22 + index * .18, ease: softEase }}
        >
          <SystemNode size="standard" active={services && key === "root"}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={label}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: .22, ease: softEase }}
              >
                {label}
              </motion.span>
            </AnimatePresence>
          </SystemNode>
          <AnimatePresence>
            {services && key === "rightChild" && (
              <motion.span
                key="failure"
                initial={{ opacity: 0, scale: .8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: .8 }}
                transition={{ duration: .2, delay: .12, ease: softEase }}
              >
                <FailureMarker/>
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  </div>;
}

export function SpanReconstruction() {
  const { ref, active, reducedMotion } = useReplayOnFocus<HTMLDivElement>({ enterThreshold: .34, exitThreshold: .08 });
  const [phase, setPhase] = useState<ReconstructionPhase>("flat");

  // User-driven by design: the selected state remains stable until the visitor changes tabs.
  const choose = (next: ReconstructionPhase) => setPhase(next);
  const graphMode = phase === "services" ? "services" : "relationships";
  const softEase = [0.22, 1, 0.36, 1] as const;

  return (
    <div ref={ref} className="span-reconstruction" data-focus-state={active ? "active" : "idle"}>
      <div className="reconstruction-controls" role="tablist" aria-label="Trace reconstruction stage">
        <button type="button" role="tab" aria-selected={phase === "flat"} className={phase === "flat" ? "is-active" : ""} onClick={() => choose("flat")}>FLAT SPANS</button>
        <button type="button" role="tab" aria-selected={phase === "tree"} className={phase === "tree" ? "is-active" : ""} onClick={() => choose("tree")}>RELATIONSHIPS</button>
        <button type="button" role="tab" aria-selected={phase === "services"} className={phase === "services" ? "is-active" : ""} onClick={() => choose("services")}>REQUEST JOURNEY</button>
      </div>

      <motion.div layout className={`reconstruction-stage reconstruction-stage--${phase}`}>
        <AnimatePresence mode="wait" initial={false}>
          {phase === "flat" ? (
            <motion.div
              key="raw"
              className="raw-span-table"
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: reducedMotion ? 0 : .28, ease: softEase }}
            >
              <div className="raw-span-row raw-span-row--head"><span>SPAN</span><span>PARENT</span><span>SERVICE</span><span>STATUS</span></div>
              {rawSpans.map(([span, parent, service, status], index) => (
                <motion.div
                  key={span}
                  className="raw-span-row"
                  initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: .24, delay: reducedMotion ? 0 : index * .055, ease: softEase }}
                >
                  <strong>{span}</strong><span>{parent}</span><span>{service}</span><span className={status === "ERROR" ? "is-error" : ""}>{status}</span>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="graph"
              className="reconstruction-graph-stage"
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -5 }}
              transition={{ duration: reducedMotion ? 0 : .3, ease: softEase }}
            >
              <RelationshipGraph mode={graphMode} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <p className="reconstruction-note">Flat telemetry becomes understandable only after parent-child relationships are reconstructed.</p>
    </div>
  );
}

export function QueryTimeDecision() {
  const steps = ["group by traceId","index spans by spanId","resolve parentSpanId","identify roots / orphans","build hierarchy"];
  return <ReplayOnFocus className="query-decision" enterThreshold={0.32} exitThreshold={0.08}>{({active,cycle,reducedMotion}) => <><motion.div className="query-decision__ingest" initial={reducedMotion?false:{opacity:.2,y:8}} animate={active||reducedMotion?{opacity:1,y:0}:{opacity:.2,y:8}}><span className="technical-label">INGEST</span><strong>Store raw span relationships</strong><p>Keep ingestion comparatively straightforward and preserve the telemetry model.</p></motion.div><motion.div className="decision-arrow" animate={{opacity:active||reducedMotion?1:.2}}>↓</motion.div><div className="query-decision__steps"><span className="technical-label">QUERY</span>{steps.map((step,index)=><motion.div key={`${cycle}-${step}`} initial={reducedMotion?false:{opacity:.16,x:-8}} animate={active||reducedMotion?{opacity:1,x:0}:{opacity:.16,x:-8}} transition={{delay:.28+index*.16}}><span>{String(index+1).padStart(2,"0")}</span>{step}</motion.div>)}</div></>}</ReplayOnFocus>;
}

export function TraceDurationView() {
  const [mode,setMode] = useState<"flow"|"spans">("flow");
  const rows = [["API","780ms",100,false],["ORDER","690ms",88,false],["INVENTORY","120ms",20,false],["PAYMENT","610ms",76,true]] as const;
  return <ReplayOnFocus className="trace-duration" enterThreshold={0.34} exitThreshold={0.08}>
    {({active,cycle,reducedMotion}) => <>
      <div className="mode-tabs" role="tablist" aria-label="Trace visualization mode">
        <button type="button" role="tab" aria-selected={mode==="flow"} className={mode==="flow"?"is-active":""} onClick={()=>setMode("flow")}>FLOW</button>
        <button type="button" role="tab" aria-selected={mode==="spans"} className={mode==="spans"?"is-active":""} onClick={()=>setMode("spans")}>SPANS</button>
      </div>
      {mode==="flow" ? <div className="duration-flow">
        {rows.map(([label,duration,,failed],index)=><motion.div key={`${cycle}-${label}`} style={{marginLeft:index>1?34:index*17}} initial={reducedMotion?false:{opacity:.15,y:5}} animate={active||reducedMotion?{opacity:1,y:0}:{opacity:.15,y:5}} transition={{delay:index*.33}}><strong>{label}</strong><TimestampLabel>{duration}</TimestampLabel>{failed&&<motion.span initial={reducedMotion?false:{opacity:0}} animate={active||reducedMotion?{opacity:1}:{opacity:0}} transition={{delay:1.25}}><FailureMarker/></motion.span>}{!failed&&index>1&&<SuccessMarker/>}</motion.div>)}
      </div> : <div className="duration-bars">
        {rows.map(([label,duration,width,failed],index)=><div key={label} style={{marginLeft:index>1?36:index*18}}><div><strong>{label}</strong><TimestampLabel>{duration}</TimestampLabel>{failed&&<motion.span initial={{opacity:0}} animate={active||reducedMotion?{opacity:1}:{opacity:0}} transition={{delay:.42+index*.34}}><FailureMarker/></motion.span>}</div><span><motion.i className={failed?"is-failed":""} initial={reducedMotion?false:{scaleX:0}} animate={active||reducedMotion?{scaleX:1}:{scaleX:0}} transition={{duration:.58,delay:index*.34,ease}} style={{width:`${width}%`}}/></span></div>)}
      </div>}
    </>}
  </ReplayOnFocus>;
}
