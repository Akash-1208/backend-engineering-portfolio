import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useActiveSection } from "@/context/ActiveSectionContext";

const scenes: Record<string, [string,string,string,string,string,string]> = {
  work: ["REQUEST","SIMULATE","event 42","SPAN","TRACE","trace 8f3..."],
  systems: ["SERVICE_A","EVENT_BUS","publish","CALLBACK","SERVICE_B","+218ms"],
  experience: ["HOST","ORCHESTRATOR","route","CONNECTOR","VENDOR","ACK"],
  stack: ["APPLICATION","MESSAGING","ready","DATA","OBSERVABILITY","registered"],
  about: ["BACKEND","SYSTEMS","context","TOOLING","RELIABILITY","state"],
  direction: ["BACKEND","GO","branch","K8S","DISTRIBUTED","next"],
  contact: ["REQUEST","ENGINEERING","complete","ROUTE","CONTACT","200 OK"],
};

export function AmbientSystemLayer() {
  const reduced = Boolean(useReducedMotion());
  const active = useActiveSection();
  const scene = scenes[active] ?? scenes.work;
  return (
    <div className={`ambient-system ${reduced ? "is-static" : ""}`} aria-hidden="true">
      <AnimatePresence mode="wait">
        <motion.div key={`${active}-one`} className="ambient-fragment ambient-fragment--one" initial={reduced?false:{opacity:0,y:5}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-4}} transition={{duration:.5}}><span>{scene[0]}</span><i/><b>{scene[1]}</b><em>{scene[2]}</em></motion.div>
      </AnimatePresence>
      <AnimatePresence mode="wait">
        <motion.div key={`${active}-two`} className="ambient-fragment ambient-fragment--two" initial={reduced?false:{opacity:0,y:-5}} animate={{opacity:1,y:0}} exit={{opacity:0,y:4}} transition={{duration:.5,delay:.08}}><span>{scene[3]}</span><i/><b>{scene[4]}</b><em>{scene[5]}</em></motion.div>
      </AnimatePresence>
    </div>
  );
}
