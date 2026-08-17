import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { SectionLabel } from "@/components/SectionLabel";
import { ReplayOnFocus, RevealOnFocus } from "@/components/motion/SystemMotion";
import { SectionActivationHeader } from "@/components/SectionActivationHeader";
import { SYSTEM_EASE } from "@/motion/animationTimings";
import { siteConfig } from "@/config/site";
import { MiniFlow } from "@/components/MiniFlow";

const problems = [
  ["01", "Distributed workflows", "Long-running backend processes involving state transitions, correlation, retries and external-system coordination.", "workflow"],
  ["02", "Asynchronous integrations", "Callbacks, messaging, real-time protocols and systems where work continues after the original request returns.", "async"],
  ["03", "Reliability & failure handling", "Race conditions, message ordering, retries, cancellation, failure modes and recovery trade-offs.", "reliability"],
  ["04", "Developer tooling & observability", "Tools that help engineers simulate, inspect and diagnose backend behavior.", "tooling"],
] as const;

const experience = [
  ["Backend integration systems", "Spring Boot services connecting warehouse systems with external automation and fleet platforms."],
  ["Workflow orchestration", "Long-running asynchronous processes using Camunda with correlation, retries and failure handling."],
  ["Async communication", "RabbitMQ, WebSockets and callback-driven integration patterns across distributed services."],
  ["Distributed-system debugging", "Race conditions, message ordering, API failures and inconsistent workflow state."],
];

const stacks = [
  ["USED PROFESSIONALLY", ["Java", "Spring Boot", "REST APIs", "Microservices", "RabbitMQ", "Camunda", "SQL Server", "MongoDB", "WebSockets", "JPA / Hibernate", "JUnit / Mockito"]],
  ["PROJECT EXPERIENCE", ["PostgreSQL", "OpenTelemetry", "OTLP / Protobuf", "React", "React Flow", "Spring AOP", "Flyway", "STOMP", "WAMP"]],
  ["ENGINEERING DIRECTION", ["Go", "Kubernetes", "Redis", "Distributed System Design"]],
] as const;

function ProblemSignal({ type }: { type: "workflow" | "async" | "reliability" | "tooling" }) {
  return <MiniFlow type={type} />;
}


export function BackendProblems() {
  return (
    <section id="systems" className="content-section page-shell">
      <SectionActivationHeader label="02 / BACKEND PROBLEMS I WORK ON" title="Backend problems I work on" />
      <ReplayOnFocus className="problem-grid problem-grid--connected" enterThreshold={0.28} exitThreshold={0.08}>
        {({active,cycle,reducedMotion}) => <>
          <motion.span key={`connector-${cycle}`} className="problem-connector" initial={reducedMotion?false:{ scaleX: 0 }} animate={active||reducedMotion?{ scaleX: 1 }:{scaleX:0}} transition={{ duration: 0.42, ease:SYSTEM_EASE }} aria-hidden="true" />
          {problems.map(([n,h,d,type], index)=><motion.article key={`${cycle}-${h}`} className="problem-item" initial={reducedMotion?false:{opacity:0,y:10}} animate={active||reducedMotion?{opacity:1,y:0}:{opacity:0,y:10}} transition={{duration:.42,delay:index*.08,ease:SYSTEM_EASE}}><span className="technical-label">{n}</span><ProblemSignal type={type}/><h3>{h}</h3><p>{d}</p></motion.article>)}
        </>}
      </ReplayOnFocus>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="content-section page-shell">
      <SectionActivationHeader label="03 / ENGINEERING EXPERIENCE" title="Engineering Experience" />
      <div className="experience-grid">
        <ReplayOnFocus className="experience-timeline" enterThreshold={0.3} exitThreshold={0.08}>
          {({active,cycle,reducedMotion}) => <>
            <h3>ValueLabs</h3><p className="metadata">Dec 2022 — Present</p>
            <div className="experience-signal" aria-hidden="true"><motion.span key={cycle} initial={reducedMotion?false:{ scaleY: 0 }} animate={active||reducedMotion?{scaleY:1}:{scaleY:0}} transition={{ duration: 1.05, ease: SYSTEM_EASE }} /></div>
            <motion.div className="role" initial={false} animate={{opacity:active||reducedMotion?1:.38}} transition={{delay:.24}}><span className="role-node" aria-hidden="true"/><strong>Senior Software Engineer Specialist</strong><span>May 2024 — Present</span></motion.div>
            <motion.div className="role" initial={false} animate={{opacity:active||reducedMotion?1:.38}} transition={{delay:.52}}><span className="role-node" aria-hidden="true"/><strong>Software Engineer Specialist</strong><span>Dec 2022 — May 2024</span></motion.div>
            <a href={siteConfig.resumeRoute} className="text-link">View Resume <ArrowUpRight size={14}/></a>
          </>}
        </ReplayOnFocus>
        <div className="experience-themes">{experience.map(([h,d], index)=><RevealOnFocus key={h} delay={index*.07}><article><h3>{h}</h3><p>{d}</p></article></RevealOnFocus>)}</div>
      </div>
    </section>
  );
}

export function EngineeringStack() {
  return (
    <section id="stack" className="content-section page-shell">
      <SectionActivationHeader label="04 / ENGINEERING STACK" title="Engineering Stack" />
      <ReplayOnFocus className="stack-groups" enterThreshold={0.28} exitThreshold={0.08}>
        {({active,cycle,reducedMotion}) => <>{stacks.map(([title,items], index)=><motion.div className="stack-group" key={`${cycle}-${title}`} initial={reducedMotion?false:{ opacity: 0.25, x: -10 }} animate={active||reducedMotion?{opacity:1,x:0}:{opacity:.25,x:-10}} transition={{duration:.42,delay:index*.15,ease:SYSTEM_EASE}}><div className="stack-register"><motion.span className="stack-register__dot" animate={active||reducedMotion?{boxShadow:"0 0 12px rgba(76,207,181,.22)",backgroundColor:"rgba(76,207,181,.55)"}:{boxShadow:"none",backgroundColor:"rgba(76,207,181,.12)"}}/><span className="stack-register__line" aria-hidden="true"/><div className="technical-label">{title}</div></div><div className="stack-items">{items.map((item)=><span key={item}>{item}</span>)}</div></motion.div>)}</>}
      </ReplayOnFocus>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="content-section about-section page-shell">
      <SectionLabel>05 / ABOUT</SectionLabel>
      <h2>About</h2>
      <RevealOnFocus className="about-copy" amount={0.26}>
        <p className="body-large">I’m a backend engineer working primarily with Java and Spring Boot on integration-heavy enterprise systems. My work has involved asynchronous workflows, messaging, external-system integrations and distributed-state problems.</p>
        <p>Outside professional work, I build developer tools around similar engineering problems: reproducing asynchronous vendor behavior, understanding distributed traces and capturing application failures more consistently.</p>
        <div className="technical-label muted">HYDERABAD, INDIA</div>
      </RevealOnFocus>
    </section>
  );
}

export function EngineeringDirection() {
  const items = [["Go","Broadening beyond the JVM and going deeper into concurrency and systems-oriented programming."],["Kubernetes","Learning how backend workloads are deployed, coordinated and operated."],["Distributed Systems","Deepening reliability, coordination, failure-mode, consistency and scalability thinking."]] as const;
  return (
    <section id="direction" className="content-section page-shell direction-section">
      <SectionActivationHeader label="06 / ENGINEERING DIRECTION" title="Engineering Direction" />
      <div className="direction-root technical-label">BACKEND ENGINEERING</div>
      <ReplayOnFocus className="direction-motion" enterThreshold={0.3} exitThreshold={0.08}>
        {({active,cycle,reducedMotion}) => <>
          <motion.div key={`line-${cycle}`} className="direction-branch-line" initial={reducedMotion?false:{ scaleX: 0 }} animate={active||reducedMotion?{ scaleX: 1 }:{scaleX:0}} transition={{ duration: 0.42, ease:SYSTEM_EASE }} aria-hidden="true" />
          <div className="direction-grid">{items.map(([h,d], index)=><motion.article key={`${cycle}-${h}`} initial={reducedMotion?false:{opacity:0,y:10}} animate={active||reducedMotion?{opacity:1,y:0}:{opacity:0,y:10}} transition={{duration:.42,delay:.14+index*.1,ease:SYSTEM_EASE}}><span className="direction-node" aria-hidden="true"/><h3>{h}</h3><p>{d}</p></motion.article>)}</div>
        </>}
      </ReplayOnFocus>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="contact-section page-shell">
      <SectionActivationHeader label="07 / CONTACT" />
      <ReplayOnFocus className="contact-motion" enterThreshold={0.36} exitThreshold={0.08}>
        {({active,cycle,reducedMotion}) => <motion.div key={cycle} className="contact-journey" initial={reducedMotion?false:{opacity:.2}} animate={active||reducedMotion?{opacity:1}:{opacity:.2}} transition={{duration:.42}} aria-hidden="true"><span>REQUEST</span><i/><span>SYSTEM</span><i/><span>ENGINEERING</span><i/><b>CONTACT ●</b></motion.div>}
      </ReplayOnFocus>
      <h2>Let’s talk backend systems.</h2>
      <p className="body-large">I’m interested in backend engineering opportunities involving distributed systems, integrations, developer tooling and reliable services.</p>
      <div className="contact-actions"><a className="btn btn--primary system-action" href={`mailto:${siteConfig.email}`}>Email me <span className="cta-packet" aria-hidden="true"/><ArrowUpRight size={15}/></a><a className="text-link" href={siteConfig.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a><a className="text-link" href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a><a className="text-link" href={siteConfig.resumeRoute}>Resume <ArrowUpRight size={14}/></a></div>
    </section>
  );
}
