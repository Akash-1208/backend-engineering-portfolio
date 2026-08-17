# TraceFlow manual soft-animation adjustment

- Removed automatic Flat Spans -> Relationships -> Request Journey cycling.
- Tabs are now user-driven and keep the selected state stable.
- Relationships draws once with softer easing and longer connector timings.
- Request Journey reuses the exact same tree geometry and crossfades node labels instead of rebuilding the graph.
- `EXAMPLE TRACE · 8F3` remains static metadata only in Request Journey.
- Reduced-motion users receive immediate state changes.
- No other project/page animation systems were intentionally changed.

Build verification could not be completed in the sandbox because dependencies/node_modules are not included in the uploaded archive.
