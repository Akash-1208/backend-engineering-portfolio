import { useEffect } from "react";
import type { Project } from "@/data/projects";
import { ArchitectureSurface, CapabilityStatus, CaseStudySection, ProjectHero, ProjectSectionRail, RepositoryCTA, TradeoffCallout } from "@/components/case-study/CaseStudyComponents";
import { AsyncSubmissionFlow, BeforeAfterInstrumentation, DiagnosticEvent, ErrorHeroFlow, InstrumentationArchitecture } from "@/components/visuals/case-study/ErrorTrackerVisuals";
import { projects } from "@/data/projects";

const sections = [{id:"problem",label:"PROBLEM"},{id:"instrumentation",label:"AOP"},{id:"diagnostics",label:"DIAGNOSTICS"},{id:"delivery",label:"DELIVERY"},{id:"status",label:"STATUS"}];

export function ErrorTrackerPage({project}:{project:Project}) {
  useEffect(()=>{document.title="ErrorTracker — Akash Kanakari";},[]);
  return <main className="case-page case-page--error"><ProjectSectionRail sections={sections}/><ProjectHero project={project}><ErrorHeroFlow/></ProjectHero>
    <CaseStudySection id="problem" eyebrow="01 / CROSS-CUTTING PROBLEM" title="Error reporting should not be repeated inside every business method." intro={<p className="body-large">ErrorTracker explores a lightweight Java SDK boundary for capturing failures consistently without scattering monitoring calls throughout business logic.</p>}><ArchitectureSurface><BeforeAfterInstrumentation/></ArchitectureSurface></CaseStudySection>

    <CaseStudySection id="instrumentation" eyebrow="02 / ANNOTATION + AOP" title="Observe the failure without changing the failure." intro={<p>The intended annotation is <code>@TrackErrors</code>. Spring AOP around advice executes the original method, captures diagnostic context when an exception occurs, submits the event asynchronously, and then rethrows the original exception.</p>}><ArchitectureSurface><InstrumentationArchitecture/></ArchitectureSurface></CaseStudySection>

    <CaseStudySection id="diagnostics" eyebrow="03 / DIAGNOSTIC EVENT" title="Capture the context the SDK can actually prove." intro={<p>Current safe diagnostic context includes application/service name, target class, target method, exception type, exception message, stack trace and timestamp. No request/user/security context is claimed.</p>}><ArchitectureSurface><DiagnosticEvent/></ArchitectureSurface></CaseStudySection>

    <CaseStudySection id="delivery" eyebrow="04 / ASYNC DELIVERY" title="The monitoring backend should not become a synchronous business dependency." intro={<p>Submission is intentionally best-effort/fire-and-forget from the business call's perspective. Tracking failure may be logged, while the application's original exception still propagates normally.</p>}><ArchitectureSurface><AsyncSubmissionFlow/></ArchitectureSurface><TradeoffCallout benefit={<><p>Low coupling to the monitoring backend.</p><p>The business thread does not wait for monitoring persistence.</p></>} tradeoff={<><p>A diagnostic event can be lost if submission fails.</p><p>No durable retry, local buffer, queue-backed delivery or exactly-once guarantee is claimed.</p></>}/></CaseStudySection>

    <CaseStudySection id="status" eyebrow="05 / CURRENT & LIMITATIONS" title="Keep the project framed as an instrumentation experiment, not a Sentry replacement." intro={<p>The strongest story is SDK design, AOP, asynchronous side effects, preserving caller semantics and centralized diagnostics.</p>}><CapabilityStatus current={["@TrackErrors annotation-driven interception","Spring AOP around advice","Confirmed diagnostic metadata capture","Asynchronous WebClient submission","Spring Boot ingestion backend","MongoDB persistence","React inspection UI"]} limitations={["No guaranteed delivery or durable retry/buffer"]}/></CaseStudySection>

    <RepositoryCTA project={project} previous={projects[1]}/>
  </main>;
}
