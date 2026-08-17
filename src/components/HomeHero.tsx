import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { GitHubIcon } from "@/components/icons/GitHubIcon";
import { siteConfig } from "@/config/site";
import { HeroSystemFlow } from "@/components/visuals/HeroSystemFlow";
import { SYSTEM_EASE } from "@/motion/animationTimings";

export function HomeHero() {
  const reduced = Boolean(useReducedMotion());
  const visible = { opacity: 1, y: 0 };
  return (
    <section className="home-hero page-shell">
      <div className="home-hero__copy">
        <motion.div className="technical-label eyebrow hero-name" initial={reduced?false:{opacity:0,y:8}} animate={visible} transition={{duration:.34,delay:.05,ease:SYSTEM_EASE}}>AKASH KANAKARI</motion.div>
        <motion.h1 initial={reduced?false:{opacity:0,y:10}} animate={visible} transition={{duration:.42,delay:.28,ease:SYSTEM_EASE}}>Backend Engineer</motion.h1>
        <motion.p className="body-large hero-description" initial={reduced?false:{opacity:0,y:8}} animate={visible} transition={{duration:.42,delay:.53,ease:SYSTEM_EASE}}>Building backend systems, asynchronous integrations and developer tools for understanding distributed applications.</motion.p>
        <motion.p className="hero-metadata technical-label" initial={reduced?false:{opacity:0}} animate={{opacity:1}} transition={{duration:.36,delay:.72}}>Java · Spring Boot · Distributed Systems · Messaging · Observability</motion.p>
        <motion.div className="hero-actions" initial={reduced?false:{opacity:0,y:6}} animate={visible} transition={{duration:.36,delay:.82,ease:SYSTEM_EASE}}>
          <a className="btn btn--primary system-action" href="#work">Explore Engineering Work <span className="cta-packet" aria-hidden="true"/><ArrowRight size={16} /></a>
          <a className="btn btn--secondary" href={siteConfig.github} target="_blank" rel="noreferrer"><GitHubIcon size={16} /> GitHub</a>
          <a className="text-link" href={siteConfig.resumeRoute}>Resume <ArrowUpRight size={14} /></a>
        </motion.div>
      </div>
      <motion.div className="home-hero__visual" initial={reduced?false:{opacity:0,y:12}} animate={visible} transition={{duration:.5,delay:1.02,ease:SYSTEM_EASE}}><HeroSystemFlow /></motion.div>
    </section>
  );
}
