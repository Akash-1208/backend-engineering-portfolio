import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const routes = [
  {
    path: "resume",
    title: "Resume | Akash Kanakari — Backend Engineer",
    description: "Resume for Akash Kanakari, Backend Engineer focused on Java, Spring Boot, distributed systems, asynchronous integrations and developer tooling.",
  },
  {
    path: "projects/asyncsim",
    title: "AsyncSim | Akash Kanakari — Backend Engineer",
    description: "AsyncSim case study: a configurable simulator for asynchronous vendor integrations, delayed callbacks, failure scenarios and multi-protocol delivery.",
  },
  {
    path: "projects/traceflow",
    title: "TraceFlow | Akash Kanakari — Backend Engineer",
    description: "TraceFlow case study: OpenTelemetry spans reconstructed into an understandable distributed request journey with duration and failure visibility.",
  },
  {
    path: "projects/errortracker",
    title: "ErrorTracker | Akash Kanakari — Backend Engineer",
    description: "ErrorTracker case study: annotation-driven Java instrumentation using Spring AOP for centralized, best-effort application diagnostics.",
  },
];

const source = await readFile("dist/index.html", "utf8");
for (const route of routes) {
  let html = source
    .replace(/<title>.*?<\/title>/, `<title>${route.title}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${route.description}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${route.title}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${route.description}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${route.title}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${route.description}" />`);
  const target = join("dist", route.path, "index.html");
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
}
