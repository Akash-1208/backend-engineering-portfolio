import type { CSSProperties, ReactNode } from "react";

type NodeProps = {
  children: ReactNode;
  active?: boolean;
  className?: string;
  size?: "compact" | "standard" | "wide";
  wrap?: boolean;
};

export function SystemNode({ children, active = false, className = "", size = "standard", wrap = false }: NodeProps) {
  return <div className={`system-node system-node--${size} ${wrap ? "system-node--wrap" : ""} ${active ? "system-node--active" : ""} ${className}`}>{children}</div>;
}

export function DataStoreNode({ label, detail, active = false, persisted = false, className = "" }: { label: string; detail?: string; active?: boolean; persisted?: boolean; className?: string }) {
  return <div className={`data-store-node ${active ? "is-active" : ""} ${persisted ? "is-persisted" : ""} ${className}`}>
    <span className="data-store-node__cap" aria-hidden="true"/>
    <div><strong>{label}</strong>{detail && <small>{detail}</small>}</div>
    {persisted && <span className="technical-label data-store-node__status">PERSISTED</span>}
  </div>;
}

export function QueueNode({ label = "QUEUE", active = false, className = "" }: { label?: string; active?: boolean; className?: string }) {
  return <div className={`queue-node ${active ? "is-active" : ""} ${className}`}>
    <strong>{label}</strong>
    <span className="queue-node__slots" aria-hidden="true"><i/><i/><i/><i/><i/></span>
  </div>;
}

export function ProtocolLabel({ children }: { children: ReactNode }) {
  return <span className="protocol-label">{children}</span>;
}

export function TimestampLabel({ children }: { children: ReactNode }) {
  return <span className="timestamp-label">{children}</span>;
}

export function FailureMarker() {
  return <span className="failure-marker" aria-label="Failure">×</span>;
}

export function SuccessMarker() {
  return <span className="success-marker" aria-label="Success">✓</span>;
}

export function TechnicalSurface({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return <div className={`technical-surface ${className}`} style={style}>{children}</div>;
}
