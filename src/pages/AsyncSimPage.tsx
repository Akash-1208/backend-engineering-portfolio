import { useEffect } from "react";
import type { Project } from "@/data/projects";
import { ArchitectureSurface, CapabilityStatus, CaseStudySection, DecisionCallout, ProjectHero, ProjectSectionRail, RepositoryCTA, TradeoffCallout } from "@/components/case-study/CaseStudyComponents";
import { AsyncHeroLifecycle, AsyncModeExplorer, AsyncPersistenceNode, DependentCancelFlow, MockVsAsync, ProtocolFanout, SchedulingDecisionVisual, TemplateExecutionPipeline, VariablePropagation } from "@/components/visuals/case-study/AsyncSimVisuals";
import { SystemNode } from "@/components/TechnicalPrimitives";
import { projects } from "@/data/projects";

const sections = [
  {id:"problem",label:"PROBLEM"},{id:"model",label:"MODEL"},{id:"architecture",label:"ARCHITECTURE"},{id:"runtime",label:"RUNTIME"},{id:"dependencies",label:"DEPENDENCIES"},{id:"failure",label:"FAILURE"},{id:"tradeoffs",label:"TRADE-OFFS"},
];

export function AsyncSimPage({ project }: { project: Project }) {
  useEffect(()=>{document.title="AsyncSim — Akash Kanakari";},[]);
  return <main className="case-page case-page--asyncsim">
    <ProjectSectionRail sections={sections}/>
    <ProjectHero project={project}><AsyncHeroLifecycle/></ProjectHero>

    <CaseStudySection id="problem" eyebrow="01 / THE ENGINEERING PROBLEM" title="The hard part starts after the HTTP response." intro={<p className="body-large">Vendor integrations are often unavailable locally, shared between teams, or difficult to force into the exact lifecycle and failure state a developer needs. AsyncSim exists to reproduce that behavior without depending on the real platform.</p>}>
      <ArchitectureSurface><MockVsAsync/></ArchitectureSurface>
    </CaseStudySection>

    <CaseStudySection id="model" eyebrow="02 / CONFIGURATION-DRIVEN MODEL" title="Model vendor behavior as templates, not vendor-specific controllers." intro={<p>Each simulation can define an incoming trigger, assertions, runtime variable extraction, an immediate response, and one or more asynchronous steps. This keeps the simulator vendor-agnostic while still allowing vendor-like paths and payload behavior.</p>}>
      <div className="case-split"><ArchitectureSurface><TemplateExecutionPipeline/></ArchitectureSurface><DecisionCallout title="Configuration is the behavior"><p>The simulator does not need a new hardcoded controller for every vendor operation. The template describes what request to accept, what to validate, what context to capture, and what should happen next.</p></DecisionCallout></div>
    </CaseStudySection>

    <CaseStudySection id="architecture" eyebrow="03 / ARCHITECTURE" title="One Spring Boot application — deliberately." intro={<p>AsyncSim V1 is intentionally a single application. The problem being solved is simulation of an external asynchronous platform, not distributed execution of the simulator itself.</p>}>
      <ArchitectureSurface><div className="single-app-architecture"><SystemNode>REACT CONFIG UI</SystemNode><span>↓</span><div className="spring-boundary"><strong>SPRING BOOT APPLICATION</strong><div>{["Trigger matching","Assertions & validation","Variable extraction","Template execution","Scheduling","Protocol delivery","Run monitoring"].map(item=><span key={item}>{item}</span>)}</div></div><span>↓</span><AsyncPersistenceNode/></div></ArchitectureSurface>
      <DecisionCallout title="Keep infrastructure proportional to the use case"><p>Splitting a local simulator into distributed services would increase setup and operational complexity without improving the core V1 use case. PostgreSQL persists configuration and simulation/run state for auditability, while execution remains intentionally simple.</p></DecisionCallout>
    </CaseStudySection>

    <CaseStudySection id="runtime" eyebrow="04 / RUNTIME FLOW" title="Request context survives into events that happen later." intro={<p>The primary engineering challenge was representing a vendor interaction as a lifecycle: acknowledge now, then continue asynchronously while preserving runtime values extracted from the original request.</p>}>
      <div className="case-two-up"><ArchitectureSurface><TemplateExecutionPipeline/></ArchitectureSurface><ArchitectureSurface><VariablePropagation/></ArchitectureSurface></div>
    </CaseStudySection>

    <CaseStudySection id="dependencies" eyebrow="05 / DEPENDENT OPERATIONS" title="Create and cancel belong to the same simulated lifecycle." intro={<p>A later operation may need context created by an earlier simulation run. Dependent templates let a cancel operation locate that run, reuse the extracted identifier, and cancel outstanding scheduled callbacks.</p>}>
      <ArchitectureSurface><DependentCancelFlow/></ArchitectureSurface>
      <TradeoffCallout benefit={<p>Related operations can model a realistic vendor lifecycle instead of treating every request as isolated.</p>} tradeoff={<p>Runtime scheduling is still in-process; persisted run state does not imply durable reconstruction of pending jobs after a process restart.</p>}/>
    </CaseStudySection>

    <CaseStudySection id="failure" eyebrow="06 / FAILURE & DELIVERY" title="A simulator is most useful when it can reproduce the uncomfortable paths." intro={<p>AsyncSim supports confirmed failure behaviors such as delay, drop, duplicate and invalid payload scenarios, alongside cancellation. The same simulation model can deliver through HTTP callbacks, STOMP or basic WAMP.</p>}>
      <div className="case-two-up"><ArchitectureSurface><AsyncModeExplorer/></ArchitectureSurface><ArchitectureSurface><ProtocolFanout/></ArchitectureSurface></div>
    </CaseStudySection>

    <CaseStudySection id="tradeoffs" eyebrow="07 / SCHEDULING & TRADE-OFFS" title="Use the smallest scheduler that satisfies V1." intro={<p>Delayed callbacks need configurable timing, concurrent pending work, asynchronous execution and cancellation. For a local development tool, ScheduledExecutorService met those requirements without introducing a persistent distributed scheduler.</p>}>
      <div className="case-split"><ArchitectureSurface><SchedulingDecisionVisual/></ArchitectureSurface><DecisionCallout title="ScheduledExecutorService for V1" limitation={<p>Scheduled work is primarily in-process. Do not interpret persisted run state as guaranteed scheduled-job recovery after restart.</p>}><p>Kafka, Quartz or another durable scheduler would add infrastructure and setup complexity that was not necessary to prove the simulator concept.</p></DecisionCallout></div>
      <CapabilityStatus current={["Configurable HTTP trigger paths and methods","Assertions and runtime variable extraction","Immediate responses plus delayed events","HTTP callbacks, STOMP and basic WAMP","Dependent templates and cancellation","Delay, drop, duplicate and invalid-payload failure injection","PostgreSQL persistence and React configuration UI"]} roadmap={["Kafka and MQTT delivery","Conditional event/step execution","Request/response recording and replay","Stronger containerized local setup","Authentication","Richer protocol extensibility"]} limitations={["In-process scheduling; no durable restart-recovery claim","Basic/minimal WAMP behavior rather than a full WAMP router","No unmeasured throughput, scale or performance claims"]}/>
    </CaseStudySection>

    <RepositoryCTA project={project} next={projects[1]}/>
  </main>;
}
