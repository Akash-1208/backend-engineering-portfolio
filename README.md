# Akash — Backend Engineering Portfolio

React + Vite + TypeScript portfolio focused on backend engineering, distributed systems, asynchronous integrations, observability and developer tooling.

## Stack

- React
- Vite
- TypeScript
- React Router
- Tailwind CSS v4
- Motion for React
- Lucide React for interface icons only
- Custom HTML/CSS/SVG technical diagrams

## Local development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

Preview:

```bash
npm run preview
```

## Routes

- `/`
- `/projects/asyncsim`
- `/projects/traceflow`
- `/projects/errortracker`

Unknown routes render a themed `ROUTE_NOT_FOUND` page.

## Static hosting

- `netlify.toml` contains the SPA fallback.
- `vercel.json` serves real static files first, then falls back to `index.html` for React Router routes.

## Assets still to supply

The code intentionally does not fabricate assets that were not provided. Before final hosting, add a public resume PDF if a Resume CTA is desired and add real project screenshots for AsyncSim and TraceFlow when available.


## Phase 7

Final experience/correctness pass adds the light Architecture Workspace theme, resume route, collision-safe technical choreography, datastore persistence visuals, cinematic project boot states, and active-section ambient system scenes. See `PHASE7_STATUS.md`.
