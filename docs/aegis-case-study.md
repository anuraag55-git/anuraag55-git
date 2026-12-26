<p align="center">
  <img src="../assets/project-aegis-banner.jpg" alt="AEGIS original decorative drone surveillance artwork" width="100%">
</p>

# AEGIS — AI-Enabled Guardian for Intelligent Surveillance

**Public case study · résumé-derived summary**

> **Evidence status:** The `Drone-Security-Agent` repository is private and was not accessible to the GitHub connection used for this audit. This page does not expose a private repository URL, source code, credentials or a private link. The capabilities below come from the supplied résumé and are not represented as a fresh source-code audit. The banner is original decorative artwork, not an application screenshot.

## Problem statement

Surveillance workflows can produce large volumes of video and telemetry that are difficult for an analyst to search and interpret. AEGIS was conceived as an AI-assisted way to organise recorded observations and surface operational events while keeping simulated telemetry distinct from real aircraft data.

## Résumé-described capabilities

The supplied résumé describes:

- Python, OpenCV and FastAPI for video processing and backend workflows.
- SQLite for storing and searching surveillance observations.
- Timestamped observations and an AI analyst interface for querying them.
- A Next.js dashboard with operational alerts such as low battery and geofence violations.
- Simulated telemetry rather than a connection to live aircraft.

These are project-summary claims from the supplied document, not newly verified implementation details.

## Conceptual workflow

```mermaid
flowchart TD
    A[Recorded video input] --> B[Frame processing / OpenCV]
    B --> C[Timestamped observations]
    C --> D[(SQLite observation store)]
    D --> E[Analyst query interface]
    T[Simulated telemetry] --> F[Alert rules]
    F --> G[Operational alerts]
    E --> H[Scoped analyst review]
```

This diagram is a **conceptual summary of the résumé description**, not a verified architecture diagram from the private source.

## Résumé-listed stack

| Area | Technologies listed in the supplied résumé |
|---|---|
| Video and backend | Python · OpenCV · FastAPI |
| Observation storage | SQLite |
| Analyst interface | Next.js |
| Telemetry | Simulated; no live aircraft feed claimed |

## Safety and evidence boundaries

- Do not interpret simulated battery, location or geofence events as real aircraft telemetry.
- Do not treat this public summary as proof of production readiness, aviation safety or real-world surveillance effectiveness.
- No public demo URL is included because a verified public demo was not available through the permitted audit sources.
- No private source excerpt, credential, environment file or private link is included.

## Verification checklist for a future public case study

When the owner can provide authorised access, document:

1. The actual backend routes and data model.
2. The video-frame sampling and timestamping implementation.
3. The distinction between recorded evidence and simulated telemetry.
4. Alert-rule tests and expected outputs.
5. Genuine application screenshots or a verified public demo.
6. Installation, configuration, testing and limitation sections based on the source.

## Limitations

- Private source was not inspected in this audit.
- No genuine AEGIS application screenshot or verified public demo is presented.
- Implementation details beyond the supplied résumé remain unverified.

## Future improvements

- Publish an authorised, sanitised architecture and API summary.
- Add genuine evidence captures with simulated data clearly labelled.
- Document alert-rule tests and failure cases.
- Provide a public demo only after verifying that it is accessible and safe to share.
