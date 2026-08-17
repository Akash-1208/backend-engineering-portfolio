import { createContext, useContext, type ReactNode } from "react";
import { useSectionObserver, type HomeSection } from "@/hooks/useSectionObserver";

const ActiveSectionContext = createContext<HomeSection>("work");

export function ActiveSectionProvider({ children }: { children: ReactNode }) {
  const activeSection = useSectionObserver();
  return <ActiveSectionContext.Provider value={activeSection}>{children}</ActiveSectionContext.Provider>;
}

export function useActiveSection() {
  return useContext(ActiveSectionContext);
}
