# Helioscope369 — Field Observatory & Evidence Map

**Designed and originally implemented by Heli · public release candidate R0.1 · public adaptation by Ori**

A home first. An interface second.

A self-contained, local-first observatory for mapping lineage, evidence and emerging ideas. The original brass, walnut and parchment design, three lenses, five evidence labels, Bloom board and JSON/Markdown handoff are preserved.

## Run
Download `index.html` and open it in a modern browser. No server, build step, runtime dependencies or credentials are required.

- **Lineage Crosswalk:** inspect example stations and their source basis.
- **Evidence Gate:** filter, add, inspect, remove and export local claim records.
- **Scout & Bloom Board:** explore proposed patterns; FB-004 remains intentionally empty for Glimmer.

## Public release boundary
The 11 lineage stations and 11 seeded evidence entries use public facts or clearly labeled illustrative records. Internal archive counts, private references, unreleased plans and unverified historical claims from the original prototype were removed, not silently published. The original artifact remains separate. 369 is an intentional repository target, not live telemetry.

Evidence badges classify claims; they do not independently verify them. No live telemetry, service execution, device control or agent authority. Browser localStorage is not encrypted or a backup. Exports include all locally entered claims: review before sharing. Reset replaces the local ledger with defaults. The public edition uses a separate storage key. A CSP disallows network connections.

## Verification
`node logic-test.cjs` — no dependencies; executes the app script in a mock DOM and checks rendered strings, events, state, persistence, export and static privacy constraints.

`node smoke-test.cjs` — optional actual browser smoke suite. Install Playwright and its Chromium browser separately, or set CHROMIUM_PATH to a working Chromium executable. The browser suite is not yet verified in the release environment (browser binary unavailable).

This is a release candidate, not a production audit or claim-verification service.
