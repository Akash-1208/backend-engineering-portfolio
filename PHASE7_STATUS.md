# Phase 7 status

Phase 7 is the final experience/correctness pass before deployment review.

## Implemented

- React + Vite + TypeScript architecture preserved.
- Dark "Observability Console" theme preserved.
- Complete light "Architecture Workspace" theme added with persisted user preference and system-preference fallback.
- Navbar theme toggle added on desktop and mobile.
- `/resume` route added with native PDF viewing, download/open actions when `public/resume.pdf` is present, and an explicit missing-asset state when it is not.
- AsyncSim hero restructured into dedicated synchronous-processing, ACK/status, phase-boundary, timestamp and asynchronous-event lanes to remove timestamp/status collisions.
- Shared diagram spacing tokens added for node/label/path/status/branch safe zones.
- ErrorTracker packet paths moved into dedicated side/bottom lanes so pulses do not travel across technical labels.
- TraceFlow span-persistence visual added: OTLP spans → PostgreSQL → persisted → query/reconstruct.
- AsyncSim PostgreSQL and ErrorTracker MongoDB now use a shared geometric datastore primitive.
- Generic homepage architecture now uses curated queue/worker and datastore primitives plus a request/response round trip.
- Project hero boot/status choreography added for AsyncSim, TraceFlow and ErrorTracker.
- Ambient system fragments now evolve with the currently active homepage section.
- AsyncSim failure-mode animation is now viewport-aware and stops/reset correctly when off-screen.
- Homepage project CTAs normalized to `View Case Study`.
- Resume route shell metadata added to post-build static route generation.

## Asset blocker

`public/resume.pdf` is not present. Do not deploy with the resume route in its current missing-asset state unless the user explicitly accepts that state.

Still recommended before deployment:

- AsyncSim Template Builder screenshot
- AsyncSim run-monitoring screenshot
- TraceFlow distributed-trace graph screenshot
- TraceFlow selected-span/detail screenshot

## Validation performed

- TS/TSX syntax transpilation audit: passed.
- Local `@/` import resolution audit: passed.
- CSS brace/parenthesis structural audit: passed.
- JSON config parse audit: passed.
- Development-stage placeholder wording scan: passed.

## Production build

`npm install` was attempted in the execution environment but registry access timed out. A real `npm run build` could therefore not be completed here. Run locally before deployment.
