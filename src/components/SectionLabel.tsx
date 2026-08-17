import type { ReactNode } from "react";

type SectionLabelProps = { children: ReactNode };

export function SectionLabel({ children }: SectionLabelProps) {
  return <div className="technical-label section-label">{children}</div>;
}
