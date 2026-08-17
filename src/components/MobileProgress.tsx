import { useScrollActivity } from "@/hooks/useScrollActivity";

export function MobileProgress({ index, total, label, progress }: { index: number; total: number; label: string; progress: number }) {
  const visible = useScrollActivity();
  const safe = Math.max(0, Math.min(1, progress));
  return (
    <div className={`mobile-progress ${visible ? "is-visible" : ""}`} aria-hidden="true">
      <div className="mobile-progress__meta"><span>{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span><strong>{label}</strong></div>
      <div className="mobile-progress__track"><span style={{ transform: `scaleX(${safe})` }} /><i style={{ left: `calc(${safe * 100}% - 4px)` }} /></div>
    </div>
  );
}
