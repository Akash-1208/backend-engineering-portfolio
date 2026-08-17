import { useEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ReplayOnFocus } from "@/components/motion/SystemMotion";
import { SYSTEM_EASE } from "@/motion/animationTimings";
import { useProjectRailProgress } from "@/hooks/useProjectRailProgress";
import type { Project } from "@/data/projects";
import { ProtocolLabel, TechnicalSurface } from "@/components/TechnicalPrimitives";
import { MobileProgress } from "@/components/MobileProgress";

function ProjectBootSequence({ slug }: { slug: Project["slug"] }) {
  const copy = slug === "asyncsim" ? ["SIMULATION READY","AWAITING REQUEST","PROCESSING"] : slug === "traceflow" ? ["TRACE CONTEXT RECEIVED","RESOLVING SPANS","REQUEST TREE ACTIVE"] : ["INSTRUMENTATION ACTIVE","WAITING FOR FAILURE","OBSERVING"];
  return <ReplayOnFocus className="project-boot-sequence" enterThreshold={0.28} exitThreshold={0.06}>{({active,cycle,reducedMotion}) => <>{copy.map((label,index)=><motion.span key={`${cycle}-${label}`} className="technical-label" initial={reducedMotion?false:{opacity:0,x:-5}} animate={reducedMotion?{opacity:index===copy.length-1?.82:0,x:0}:active?{opacity:[0,.82,.82,0],x:0}:{opacity:0,x:-5}} transition={{duration:.75,delay:index*.42,ease:SYSTEM_EASE}}>{label}</motion.span>)}</>}</ReplayOnFocus>;
}

export function ProjectHero({ project, children }: { project: Project; children: ReactNode }) {
  return (
    <section className="case-hero page-shell">
      <div className="case-hero__copy">
        <ProjectRouteLink className="text-link case-back project-route-link--back" to="/#work"><ArrowLeft size={14}/> Back to Selected Work</ProjectRouteLink>
        <div className="technical-label section-label">{project.index} / {project.category}</div>
        <h1>{project.title}</h1>
        <p className="case-hero__subtitle">{project.subtitle}</p>
        <p className="body-large">{project.description}</p>
        <div className="project-tech">{project.technologies.map((technology) => <ProtocolLabel key={technology}>{technology}</ProtocolLabel>)}</div>
        <div className="case-hero__actions">
          <a className="btn btn--secondary" href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>
          {project.secondaryGithub && <a className="text-link" href={project.secondaryGithub} target="_blank" rel="noreferrer">Backend / UI <ArrowUpRight size={14}/></a>}
        </div>
      </div>
      <TechnicalSurface className="case-hero__visual focus-surface"><ProjectBootSequence slug={project.slug}/>{children}</TechnicalSurface>
    </section>
  );
}

export function CaseStudySection({ id, eyebrow, title, intro, children, className = "" }: { id: string; eyebrow: string; title: string; intro?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`case-section page-shell ${className}`}>
      <ReplayOnFocus className="case-section__heading" enterThreshold={0.32} exitThreshold={0.08}>
        {({active,cycle,reducedMotion}) => <motion.div key={cycle} initial={reducedMotion?false:{opacity:.28,y:10}} animate={active||reducedMotion?{opacity:1,y:0}:{opacity:.28,y:10}} transition={{duration:.42,ease:SYSTEM_EASE}}>
          <div className="case-heading-signal"><div className="technical-label section-label">{eyebrow}</div><motion.span initial={reducedMotion?false:{scaleX:0}} animate={active||reducedMotion?{scaleX:1}:{scaleX:0}} transition={{duration:.42,delay:.08,ease:SYSTEM_EASE}}/></div>
          <motion.h2 initial={reducedMotion?false:{opacity:0,y:8}} animate={active||reducedMotion?{opacity:1,y:0}:{opacity:0,y:8}} transition={{duration:.42,delay:.12,ease:SYSTEM_EASE}}>{title}</motion.h2>
          {intro && <motion.div className="case-section__intro" initial={reducedMotion?false:{opacity:0,y:6}} animate={active||reducedMotion?{opacity:1,y:0}:{opacity:0,y:6}} transition={{duration:.42,delay:.22,ease:SYSTEM_EASE}}>{intro}</motion.div>}
        </motion.div>}
      </ReplayOnFocus>
      {children}
    </section>
  );
}

export function ArchitectureSurface({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <TechnicalSurface className={`architecture-surface ${className}`}>{children}</TechnicalSurface>;
}

export function DecisionCallout({ title, children, limitation }: { title: string; children: ReactNode; limitation?: ReactNode }) {
  return (
    <ReplayOnFocus className="decision-callout" enterThreshold={0.34} exitThreshold={0.08}>
      {({active,cycle,reducedMotion}) => <motion.div key={cycle} initial={reducedMotion?false:{opacity:.3,y:10}} animate={active||reducedMotion?{opacity:1,y:0}:{opacity:.3,y:10}} transition={{duration:.42,ease:SYSTEM_EASE}}>
        <div className="technical-label decision-callout__label">DESIGN DECISION</div>
        <motion.div className="decision-flow-line" initial={reducedMotion?false:{scaleX:0}} animate={active||reducedMotion?{scaleX:1}:{scaleX:0}} transition={{duration:.42,delay:.08}}/>
        <h3>{title}</h3>
        <div className="decision-callout__body">{children}</div>
        {limitation && <motion.div className="decision-callout__limitation" initial={reducedMotion?false:{opacity:0}} animate={active||reducedMotion?{opacity:1}:{opacity:0}} transition={{delay:.28,duration:.32}}><span className="technical-label">LIMITATION</span>{limitation}</motion.div>}
      </motion.div>}
    </ReplayOnFocus>
  );
}

export function TradeoffCallout({ benefit, tradeoff }: { benefit: ReactNode; tradeoff: ReactNode }) {
  return (
    <ReplayOnFocus className="tradeoff-callout" enterThreshold={0.34} exitThreshold={0.08}>
      {({active,cycle,reducedMotion}) => <>
        <motion.div key={`b-${cycle}`} initial={reducedMotion?false:{opacity:.25,x:-10}} animate={active||reducedMotion?{opacity:1,x:0}:{opacity:.25,x:-10}} transition={{duration:.42}}><span className="technical-label status-current">BENEFIT</span>{benefit}</motion.div>
        <motion.div className="tradeoff-callout__vs technical-label" animate={{opacity:active||reducedMotion?1:.25}}>VS</motion.div>
        <motion.div key={`t-${cycle}`} initial={reducedMotion?false:{opacity:.25,x:10}} animate={active||reducedMotion?{opacity:1,x:0}:{opacity:.25,x:10}} transition={{duration:.42,delay:.16}}><span className="technical-label status-limit">TRADE-OFF</span>{tradeoff}</motion.div>
      </>}
    </ReplayOnFocus>
  );
}

export function CapabilityStatus({ current, roadmap, limitations }: { current: string[]; roadmap?: string[]; limitations: string[] }) {
  return (
    <div className="capability-status">
      <div><span className="technical-label status-current">CURRENT</span>{current.map((item) => <p key={item}>{item}</p>)}</div>
      {roadmap && <div><span className="technical-label status-roadmap">ROADMAP</span>{roadmap.map((item) => <p key={item}>{item}</p>)}</div>}
      <div><span className="technical-label status-limit">LIMITATIONS</span>{limitations.map((item) => <p key={item}>{item}</p>)}</div>
    </div>
  );
}

export function ProjectScreenshot({ title, description, src }: { title: string; description: string; src?: string }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  if (!src) return null;
  return (
    <>
      <button ref={triggerRef} className="project-screenshot" type="button" onClick={() => setOpen(true)} aria-label={`Expand ${title}`}>
        <img src={src} alt={description || title} loading="lazy" decoding="async"/>
        <span className="project-screenshot__caption technical-label">ACTUAL PROJECT INTERFACE · CLICK TO EXPAND</span>
      </button>
      <AnimatePresence>{open && <ScreenshotLightbox src={src} title={title} onClose={() => { setOpen(false); requestAnimationFrame(() => triggerRef.current?.focus()); }} />}</AnimatePresence>
    </>
  );
}

function ScreenshotLightbox({ src, title, onClose }: { src: string; title: string; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab") {
        event.preventDefault();
        closeRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = previousOverflow; };
  }, [onClose]);
  return (
    <motion.div className="screenshot-lightbox" role="dialog" aria-modal="true" aria-label={title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
      <button ref={closeRef} type="button" aria-label="Close screenshot" onClick={onClose}><X size={20}/></button>
      <motion.img src={src} alt={title} initial={{ scale: .97 }} animate={{ scale: 1 }} onMouseDown={(event) => event.stopPropagation()}/>
    </motion.div>
  );
}

export function RepositoryCTA({ project, previous, next }: { project: Project; previous?: Project; next?: Project }) {
  return (
    <section className="repository-cta page-shell">
      <div><div className="technical-label section-label">EXPLORE THE IMPLEMENTATION</div><h2>{project.title} on GitHub</h2><a className="btn btn--primary" href={project.github} target="_blank" rel="noreferrer">Open repository <ArrowUpRight size={15}/></a></div>
      <div className="project-nav-links">
        {previous ? <ProjectRouteLink to={previous.route}>← {previous.title}</ProjectRouteLink> : <ProjectRouteLink to="/#work">← Back to Work</ProjectRouteLink>}
        {next ? <ProjectRouteLink to={next.route}>{next.title} →</ProjectRouteLink> : <ProjectRouteLink to="/#work">Back to Work →</ProjectRouteLink>}
      </div>
    </section>
  );
}

export type ProjectSection = { id: string; label: string };

export function ProjectSectionRail({ sections }: { sections: ProjectSection[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? "");
  const { pathname } = useLocation();
  const ids = useMemo(() => sections.map((section) => section.id), [sections]);
  const { position, step, reducedMotion } = useProjectRailProgress(ids, active);

  useEffect(() => {
    const nodes = sections.map((section) => document.getElementById(section.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio);
      if (visible[0]) setActive(visible[0].target.id);
    }, { rootMargin: "-26% 0px -58% 0px", threshold: [0,.15,.4] });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname, sections]);

  const activeIndex = Math.max(0, ids.indexOf(active));
  const max = Math.max(1, (ids.length - 1) * step);
  const progress = Math.max(0, Math.min(1, position / max));
  return <>
    <aside className="project-section-rail glass-rail" aria-label="Case study sections">
      <div className="glass-rail__header technical-label">PROJECT FLOW</div>
      <span className="project-section-rail__track" aria-hidden="true"/>
      <span className="project-section-rail__complete" style={{height:Math.max(0,position)}} aria-hidden="true"/>
      <span className="project-section-rail__trail" style={{transform:`translate3d(0, ${Math.max(0,position-18)}px, 0)`}} aria-hidden="true"/>
      <span className="project-section-rail__packet" style={{transform:`translate3d(0, ${reducedMotion ? activeIndex*step : position}px, 0)`}} aria-hidden="true"><i/></span>
      <nav>{sections.map((section,index) => <a key={section.id} href={`#${section.id}`} className={`${active===section.id?"is-active":""} ${index<activeIndex?"is-complete":""}`}><span className="project-section-rail__node"/><span className="project-section-rail__index">{String(index+1).padStart(2,"0")}</span><span className="project-section-rail__label">{section.label}</span></a>)}</nav>
    </aside>
    <MobileProgress index={activeIndex} total={sections.length} label={sections[activeIndex]?.label ?? "PROJECT"} progress={progress}/>
  </>;
}

export function ProjectRouteLink({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const [leaving, setLeaving] = useState(false);

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (reduceMotion) { navigate(to); return; }
    setLeaving(true);
    window.setTimeout(() => navigate(to), 300);
  };

  const back = to.includes("#work");
  return <a href={to} onClick={onClick} className={`${className} project-route-link ${back?"project-route-link--back":"project-route-link--forward"} ${leaving?"is-leaving":""}`}>{children}<span className="project-route-link__path" aria-hidden="true"/>{!back && <ArrowRight size={15}/>}</a>;
}
