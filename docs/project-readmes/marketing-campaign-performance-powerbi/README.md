<p align="center">
  <img src="assets/project-banner.jpg" alt="Campaign Analytics original decorative holographic dashboard artwork" width="100%">
</p>

<div align="center">
  <h1>Marketing Campaign Performance</h1>
  <h3>Interactive Power BI Analytics Dashboard</h3>
  <p><strong>Power BI · data modelling · KPI measures · multi-page reporting</strong></p>
  <p><sub>Original decorative project artwork. The screenshots below are genuine report exports.</sub></p>
</div>

## Business overview

This project presents an interactive Power BI report for analysing multi-channel marketing campaign performance across platforms, campaign types, audience segments and regions.

**Problem statement:** campaign stakeholders need to move from high-level spend and revenue monitoring to focused comparisons of channels, conversion stages, audiences and regions.

## Dashboard walkthrough

| Page | What it helps explore |
|---|---|
| **Campaign Overview** | Campaign spend, revenue, ROI, click-through rate and conversion performance |
| **Platform & Funnel** | Platform comparisons, impressions, clicks, leads, conversions and cost metrics |
| **Audience & Region** | Audience-segment and geographic performance, acquisition cost and campaign details |

The PBIX report layout contains these three page names: `Campaign Overview`, `Platform & Funnel`, and `Audience & Region`.

## Key performance indicators

The report includes measures and visuals for metrics such as:

| KPI | Business question |
|---|---|
| Total Spend | How much was invested in campaigns? |
| Total Revenue | How much revenue is attributed to campaigns? |
| ROI | How does attributed return compare with spend? |
| CTR | How effectively do campaigns generate clicks? |
| Conversion Rate | How effectively do interactions become conversions? |
| Cost Per Click (CPC) | What is the average cost of a click? |
| Cost Per Mille (CPM) | What is the cost per thousand impressions? |
| Acquisition Cost | What is the cost associated with acquiring a customer? |

Use the report's own measure definitions and active filters as the source of truth. Screenshot values are examples of the report state at capture time, not universal business benchmarks.

## Analytical flow

```mermaid
flowchart TD
    A[Campaign data] --> B[Power BI data model]
    B --> C[Data preparation and transformation]
    C --> D[Campaigns and DateTable entities]
    D --> E[KPI measures and visual calculations]
    E --> F[Campaign Overview]
    E --> G[Platform and Funnel]
    E --> H[Audience and Region]
```

The PBIX layout references `Campaigns` and `DateTable` entities and measure names including `Total Spend`, `Total Revenue`, `ROI`, `CTR`, `Conv Rate`, and `Acquisition Cost`.

## Technology stack and evidence

| Technology / artifact | Verified role |
|---|---|
| Power BI | PBIX report, data model, report pages and visuals |
| Data modelling | Campaign and date entities are referenced in the PBIX layout |
| KPI measures | Measure references are visible in the report layout |
| Power Query / DAX | Listed in the supplied résumé and project workflow; not independently executed in the Linux audit |
| PNG exports | Three genuine report-page previews are committed |

## Repository contents

```text
marketing-campaign-performance-powerbi/
├── Marketing Campaign Performance Dashboard.pbix
├── Campaign-Overview.png.png
├── Platform-Funnel.png.png
├── Audience-Region.png.png
├── Screenshot 2026-08-29 153035.png
└── assets/project-banner.jpg
```

The PBIX file is the interactive deliverable. The PNG files are static previews, not substitutes for filtering and drill-down in Power BI.

## How to explore the dashboard

1. Install and open **Power BI Desktop**.
2. Open `Marketing Campaign Performance Dashboard.pbix` from this repository.
3. Start with **Campaign Overview** for high-level metrics.
4. Open **Platform & Funnel** to compare channels and conversion stages.
5. Open **Audience & Region** for segment and geographic analysis.
6. Use the available slicers to narrow the analysis.

If Power BI requests a data-source connection, configure the source used by the original report. Do not add credentials to this README or commit them to the repository.

## Genuine dashboard screenshots

### Campaign Overview

![Actual Power BI Campaign Overview report page](Campaign-Overview.png.png)

### Platform & Funnel

![Actual Power BI Platform and Funnel report page](Platform-Funnel.png.png)

### Audience & Region

![Actual Power BI Audience and Region report page](Audience-Region.png.png)

## Verification

The audit performed on **26 Dec 2026** confirmed:

- The PBIX ZIP/package integrity check passed (`testzip` returned no corrupt member).
- The report layout contains the three expected page names.
- The three PNG previews were inspected at approximately 1162–1167 × 652–657 pixels and are readable.
- Power BI Desktop was not available in the Linux environment, so interactive refresh and filtering were not executed.

## Limitations

- The source dataset, schema, refresh process and some measure definitions are not documented in the repository.
- The Audience & Region screenshot shows that map and filled-map visuals are disabled by Power BI security settings; enable them in Power BI Desktop if that view is required.
- Regional and audience comparisons describe the dataset and should not be interpreted as causal findings.
- Interactive behavior requires Power BI Desktop or a separately configured Power BI service; no public demo link is claimed.

## Future improvements

- Document the dataset source, schema, refresh process and cleaning assumptions.
- Add DAX definitions for the principal KPI measures.
- Add evidence-backed business findings and a short analytical walkthrough.
- Enable and verify map visuals where appropriate.
- Add a reproducible report-validation checklist for future edits.
