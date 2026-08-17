import { motion } from "motion/react";
import { FailureMarker } from "@/components/TechnicalPrimitives";
import { ReplayOnFocus } from "@/components/motion/SystemMotion";
import { SYSTEM_EASE } from "@/motion/animationTimings";

const spans = [["API","620ms","100%",false],["ORDER","430ms","72%",false],["PAYMENT","180ms","38%",true]] as const;
export function TraceMini() {
  return <ReplayOnFocus className="trace-mini" enterThreshold={0.42} exitThreshold={0.1}>{({active,cycle,reducedMotion}) => <>
    <div className="trace-mini__header technical-label">TRACE 8F3A… · RECONSTRUCTING</div>
    <div className="trace-mini__flow">{spans.map(([name,duration,width,failed],index)=><motion.div className="trace-span" key={`${cycle}-${name}`} style={{marginLeft:`${index*28}px`}} initial={reducedMotion?false:{opacity:0,y:8}} animate={active||reducedMotion?{opacity:1,y:0}:{opacity:0,y:8}} transition={{duration:.42,delay:.22+index*.4,ease:SYSTEM_EASE}}><div className="trace-span__connector" aria-hidden="true"/><div className="trace-span__meta"><strong>{name}</strong><span className="timestamp-label">{duration}</span>{failed?<motion.span initial={reducedMotion?false:{opacity:0,scale:.7}} animate={active||reducedMotion?{opacity:1,scale:1}:{opacity:0,scale:.7}} transition={{delay:1.32,duration:.26}}><FailureMarker/></motion.span>:null}</div><div className="duration-track"><motion.div className={`duration-bar ${failed?"duration-bar--failed":""}`} initial={reducedMotion?false:{scaleX:0}} animate={active||reducedMotion?{scaleX:1}:{scaleX:0}} transition={{duration:.5,delay:.3+index*.42,ease:SYSTEM_EASE}} style={{width,transformOrigin:"left"}}/></div></motion.div>)}</div>
  </>}</ReplayOnFocus>;
}
