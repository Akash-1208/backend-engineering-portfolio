import { Route, Routes, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ActiveSectionProvider } from "@/context/ActiveSectionContext";
import { SiteNavbar } from "@/components/SiteNavbar";
import { SiteFooter } from "@/components/SiteFooter";
import { HomePage } from "@/pages/HomePage";
import { ProjectPage } from "@/pages/ProjectPage";
import { projects } from "@/data/projects";
import { ScrollToTop } from "@/components/ScrollToTop";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ResumePage } from "@/pages/ResumePage";
import { AmbientSystemLayer } from "@/components/AmbientSystemLayer";
import { RouteArrival } from "@/components/RouteArrival";

function RouteViewport() {
  const location = useLocation();
  const reduced = Boolean(useReducedMotion());
  return (
    <motion.div key={location.pathname} className="route-viewport" initial={reduced ? false : { opacity: .82, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .3, ease: [.2,.8,.2,1] }}>
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        {projects.map((project) => <Route key={project.slug} path={project.route} element={<ProjectPage project={project} />} />)}
        <Route path="/resume" element={<ResumePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </motion.div>
  );
}

export function App() {
  return (
    <ActiveSectionProvider>
      <ScrollToTop />
      <AmbientSystemLayer />
      <RouteArrival />
      <SiteNavbar />
      <RouteViewport />
      <SiteFooter />
    </ActiveSectionProvider>
  );
}
