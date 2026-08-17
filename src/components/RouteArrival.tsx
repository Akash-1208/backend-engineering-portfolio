import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export function RouteArrival() {
  const { pathname } = useLocation();
  const reduced = Boolean(useReducedMotion());
  const [visible, setVisible] = useState(false);
  const target = pathname.startsWith("/projects/") ? pathname.split("/").pop()?.toUpperCase() : pathname === "/resume" ? "RESUME" : pathname === "/" ? "WORK" : "ROUTE";

  useEffect(() => {
    if (reduced) return;
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 620);
    return () => window.clearTimeout(timer);
  }, [pathname, reduced]);

  if (reduced) return null;
  return <AnimatePresence>{visible && <motion.div className="route-arrival" initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-4}} transition={{duration:.22}} aria-hidden="true"><span>ROUTE</span><i/><b>{target}</b><em>DELIVERED</em></motion.div>}</AnimatePresence>;
}
