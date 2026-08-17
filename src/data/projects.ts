export type Project = {
  slug: "asyncsim" | "traceflow" | "errortracker";
  index: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  github: string;
  secondaryGithub?: string;
  route: string;
};

export const projects: Project[] = [
  {
    slug: "asyncsim",
    index: "01",
    category: "ASYNCHRONOUS SYSTEMS",
    title: "AsyncSim",
    subtitle: "Configurable asynchronous integration simulator",
    description:
      "AsyncSim reproduces external vendor behavior locally when the real platform is unavailable, shared, or difficult to control. It accepts configurable HTTP triggers, returns an immediate response, then executes delayed callbacks or real-time events through multiple protocols.",
    technologies: ["Java 17", "Spring Boot", "PostgreSQL", "HTTP", "STOMP", "WAMP", "React"],
    github: "https://github.com/Akash-1208/asyncsim",
    route: "/projects/asyncsim",
  },
  {
    slug: "traceflow",
    index: "02",
    category: "DISTRIBUTED OBSERVABILITY",
    title: "TraceFlow",
    subtitle: "Visualizing the journey of a distributed request",
    description:
      "TraceFlow ingests OpenTelemetry spans from JVM services and reconstructs them into a request hierarchy so developers can understand which operations participated in a request, how they were related, and where failures occurred.",
    technologies: ["OpenTelemetry", "OTLP", "Spring Boot", "PostgreSQL", "React Flow"],
    github: "https://github.com/Akash-1208/traceflow",
    route: "/projects/traceflow",
  },
  {
    slug: "errortracker",
    index: "03",
    category: "APPLICATION DIAGNOSTICS",
    title: "ErrorTracker",
    subtitle: "Annotation-driven application error instrumentation",
    description:
      "ErrorTracker explores consistent Java application diagnostics without scattering reporting code throughout business logic. An annotation-driven SDK intercepts failures with Spring AOP, submits diagnostics asynchronously, and preserves the original exception flow.",
    technologies: ["Spring AOP", "WebClient", "Spring Boot", "MongoDB", "React"],
    github: "https://github.com/Akash-1208/error-tracker-sdk",
    secondaryGithub: "https://github.com/Akash-1208/error-tracker-microservices",
    route: "/projects/errortracker",
  },
];
