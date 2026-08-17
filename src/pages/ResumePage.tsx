import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { siteConfig } from "@/config/site";

export function ResumePage() {
  const [available, setAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    document.title = "Resume — Akash Kanakari";
    let cancelled = false;
    fetch(siteConfig.resumePath, { method: "HEAD", cache: "no-store" })
      .then((response) => { if (!cancelled) setAvailable(response.ok && (response.headers.get("content-type") ?? "").toLowerCase().includes("pdf")); })
      .catch(() => { if (!cancelled) setAvailable(false); });
    return () => { cancelled = true; };
  }, []);

  return (
    <main className="resume-page page-shell">
      <div className="resume-page__header">
        <Link className="text-link" to="/"><ArrowLeft size={14}/> Back to portfolio</Link>
        <div className="technical-label section-label">RESUME / BACKEND ENGINEER</div>
        <h1>Akash Kanakari</h1>
        <p className="body-large">Backend Engineer</p>
        {available && <div className="resume-page__actions">
          <a className="btn btn--primary" href={siteConfig.resumePath} download>Download PDF <Download size={15}/></a>
          <a className="btn btn--secondary" href={siteConfig.resumePath} target="_blank" rel="noreferrer">Open PDF <ArrowUpRight size={15}/></a>
        </div>}
      </div>
      {available === null && <div className="resume-state technical-surface"><span className="technical-label">RESUME / CHECKING ASSET</span><p>Checking for the public PDF…</p></div>}
      {available === false && <div className="resume-state technical-surface"><span className="technical-label status-limit">RESUME PDF REQUIRED</span><h2>Public resume asset not supplied yet.</h2><p>The viewer and download route are ready. Add the final portfolio-safe PDF at <code>public/resume.pdf</code> before deployment.</p></div>}
      {available && <div className="resume-viewer technical-surface">
        <div className="resume-viewer__meta technical-label">ACTUAL RESUME / BROWSER PDF VIEWER</div>
        <object data={siteConfig.resumePath} type="application/pdf" aria-label="Akash Kanakari resume PDF">
          <p>Your browser does not support embedded PDF viewing. <a href={siteConfig.resumePath} target="_blank" rel="noreferrer">Open the resume in a new tab.</a></p>
        </object>
      </div>}
    </main>
  );
}
