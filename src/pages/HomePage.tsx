import { useEffect } from "react";
import { HomeHero } from "@/components/HomeHero";
import { ProjectFeature } from "@/components/ProjectFeature";
import { projects } from "@/data/projects";
import { SectionActivationHeader } from "@/components/SectionActivationHeader";
import { About, BackendProblems, Contact, EngineeringDirection, EngineeringStack, Experience } from "@/components/HomeSections";
import { SectionRail } from "@/components/SectionRail";


export function HomePage() {
  useEffect(() => { document.title = "Akash Kanakari | Backend Engineer"; }, []);

  return (
    <main className="home-page">
      <SectionRail />
      <HomeHero />
      <section id="work" className="selected-work page-shell">
        <div className="selected-work__intro">
          <SectionActivationHeader label="01 / SELECTED ENGINEERING WORK" title="Systems built around events, visibility and failure." intro={<p className="body-large">Engineering projects focused on asynchronous integrations, distributed request understanding and application diagnostics.</p>} />
          <div className="selected-work__meta technical-label">03 PROJECTS<br/>BACKEND / SYSTEMS / TOOLING</div>
        </div>
        <div className="selected-work__projects">{projects.map((project)=><ProjectFeature project={project} key={project.slug}/>)}</div>
      </section>
      <BackendProblems />
      <Experience />
      <EngineeringStack />
      <About />
      <EngineeringDirection />
      <Contact />
    </main>
  );
}
