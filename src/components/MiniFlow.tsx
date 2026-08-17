import type { ReactNode } from "react";

type MiniNodeProps = { children: ReactNode; tone?: "default" | "error" | "success" };

export function MiniNode({ children, tone = "default" }: MiniNodeProps) {
  return <span className={`mini-node mini-node--${tone}`}>{children}</span>;
}

export function MiniConnector({ vertical = false, branch = false }: { vertical?: boolean; branch?: boolean }) {
  return <span className={`mini-connector ${vertical ? "mini-connector--vertical" : ""} ${branch ? "mini-connector--branch" : ""}`} aria-hidden="true" />;
}

export function MiniFlow({ type }: { type: "workflow" | "async" | "reliability" | "tooling" }) {
  if (type === "workflow") return <div className="mini-flow mini-flow--linear"><MiniNode>REQUEST</MiniNode><MiniConnector/><MiniNode>A</MiniNode><MiniConnector/><MiniNode>B</MiniNode></div>;
  if (type === "reliability") return <div className="mini-flow mini-flow--linear"><MiniNode tone="error">FAIL ×</MiniNode><MiniConnector/><MiniNode>RETRY</MiniNode><MiniConnector/><MiniNode tone="success">SUCCESS ✓</MiniNode></div>;
  if (type === "tooling") return <div className="mini-flow mini-flow--linear"><MiniNode>SYSTEM</MiniNode><MiniConnector/><MiniNode>TRACE</MiniNode><MiniConnector/><MiniNode>DIAGNOSE</MiniNode></div>;
  return <div className="mini-flow mini-flow--async">
    <div className="mini-flow__main"><MiniNode>REQUEST</MiniNode><MiniConnector/><MiniNode>ACK</MiniNode></div>
    <span className="mini-flow__branch-line" aria-hidden="true" />
    <div className="mini-flow__callback"><span className="technical-label">LATER</span><MiniConnector/><MiniNode>CALLBACK</MiniNode></div>
  </div>;
}
