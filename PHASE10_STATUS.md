# Phase 10 — Layout Integrity & Diagram Correctness

- TraceFlow topology/reconstruction wrappers now share one explicit graph box for SVG and HTML node layers.
- Geometry-driven nodes fill their outer DiagramBox exactly; conflicting min-width overrides are neutralized.
- ErrorTracker fork captions were removed and branch lanes/step boxes received text-safe sizing.
- Backend Problems now use a dedicated MiniFlow/MiniNode/MiniConnector system; negative-margin diagram hacks are disabled.
- SystemNode supports compact/standard/wide sizing and controlled wrapping.
- No information architecture, theme, routing, resume, rails, or project-content changes were made.
