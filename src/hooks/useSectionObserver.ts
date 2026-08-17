import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export const HOME_SECTIONS = ["work", "systems", "experience", "stack", "about", "direction", "contact"] as const;
export type HomeSection = (typeof HOME_SECTIONS)[number];

export function useSectionObserver() {
  const location = useLocation();
  const [activeSection, setActiveSection] = useState<HomeSection>("work");

  useEffect(() => {
    if (location.pathname !== "/") return;

    const elements = HOME_SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id && HOME_SECTIONS.includes(visible[0].target.id as HomeSection)) {
          setActiveSection(visible[0].target.id as HomeSection);
        }
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0, 0.1, 0.25, 0.5] },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [location.pathname]);

  return activeSection;
}
