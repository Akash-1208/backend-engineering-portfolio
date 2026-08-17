import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { TechnicalSurface } from "@/components/TechnicalPrimitives";

export function NotFoundPage() {
  return (
    <main className="not-found page-shell">
      <TechnicalSurface className="not-found__surface focus-surface">
        <div className="technical-label section-label">404 / ROUTE_NOT_FOUND</div>
        <h1>The requested endpoint does not exist.</h1>
        <p className="body-large">This route is not part of the portfolio system graph.</p>
        <Link className="btn btn--primary" to="/"><ArrowLeft size={15}/> Return Home</Link>
      </TechnicalSurface>
    </main>
  );
}
