<div align="center">

![Popuri Anuraag — cinematic developer portfolio](assets/hero-banner.svg)

**Building thoughtful AI systems, data products, and useful software.**

**AI · Agentic Systems · Data Science · Software Development**

</div>

## Introduction

I’m **Popuri Anuraag**, an aspiring AI engineer and software developer exploring intelligent systems, data products, and useful software. My project work spans multi-agent RAG workflows, voice and desktop assistance, machine learning, and analytics.

I care about clear architecture, thoughtful interfaces, and honest documentation—especially when a project uses simulation or a prototype instead of a production integration.

## About Me

My current learning direction is building reliable AI systems with explicit boundaries between simulated behavior, real-world integrations, and explainable results. I enjoy turning a technical idea into a working, documented project that another developer can understand and run.

The projects below reflect my current technical direction and hands-on project work.

## Technology Stack

Only technologies supported by the accessible repositories are listed.

| Area | Technologies |
|---|---|
| Programming language | Python |
| AI/ML and data | XGBoost, scikit-learn, SHAP, Pandas, NumPy |
| Agentic AI and LLM | LangGraph, LangChain, Chroma, Gradio, Groq |
| Backend | Flask |
| Frontend and desktop UI | Streamlit, PySide6 |
| Analytics | Power BI |
| Data and developer tools | Chroma vector store, local JSON session state, Git |
| Speech and music | faster-whisper, edge-tts, Music21 |

## Featured Projects

*Project cards are original architecture illustrations, not screenshots. The Power BI preview below is an existing repository asset.*

### AeroMind — Multi-Agent Inspection Intelligence

![Abstract AeroMind architecture card](assets/project-aeromind.svg)

Routes operator requests through specialist agents for knowledge retrieval, mock image analysis, simulated missions, and safety checks. Drone operations are simulated; the local vision analyzer is explicitly a mock.

**Technologies:** Python, LangGraph, LangChain, Chroma, Gradio<br>
**Repository:** [aeromind-multi-agent](https://github.com/anuraag55-git/aeromind-multi-agent) · [Demo media](https://github.com/anuraag55-git/aeromind-multi-agent/tree/main/media)

```mermaid
flowchart LR
    Q[Operator request] --> R[Mission router]
    R --> K[Knowledge and RAG]
    R --> V[Mock vision]
    R --> M[Simulated mission]
    R --> S[Safety checks]
    K --> O[Response]
    V --> O
    M --> O
    S --> O
```

### JARVIS — Voice and Desktop Intelligence

![Abstract JARVIS assistant card](assets/project-jarvis.svg)

A Windows desktop assistant with voice input, Groq-backed reasoning, screen OCR, application control, and task workflows built around observation, action, and verification.

**Technologies:** Python, PySide6, Groq, faster-whisper, edge-tts<br>
**Repository:** [Repository-name-Jarvis-AI-Assistant](https://github.com/anuraag55-git/Repository-name-Jarvis-AI-Assistant)

### HouseAI — Explainable Price Prediction

![Abstract HouseAI machine-learning card](assets/project-houseai.svg)

Trains an XGBoost regressor on property data and presents predictions with SHAP explanations in an interactive Streamlit application.

**Technologies:** Python, XGBoost, scikit-learn, SHAP, Streamlit<br>
**Repository:** [house-price-ml](https://github.com/anuraag55-git/house-price-ml)

### Marketing Campaign Performance Analytics

![Abstract campaign analytics card](assets/project-marketing.svg)

An interactive Power BI report for exploring campaign spend, revenue, ROI, click-through rate, conversions, platforms, audiences, and campaign types.

**Technologies:** Power BI<br>
**Repository:** [marketing-campaign-performance-powerbi](https://github.com/anuraag55-git/marketing-campaign-performance-powerbi)

<details>
<summary>Existing dashboard preview</summary>

![Campaign Overview dashboard screenshot](assets/marketing-campaign-overview.png)

</details>

### NeuroBeats — MIDI Generation Prototype

![Abstract NeuroBeats MIDI card](assets/project-neurobeats.svg)

A Flask prototype that generates a downloadable MIDI file from a local note list. It does not currently run the included TensorFlow weights.

**Technologies:** Python, Flask, Music21<br>
**Repository:** [neuro-beats](https://github.com/anuraag55-git/neuro-beats)

## GitHub Statistics

> Live cards use public GitHub data through external services. If they do not load, the audited snapshot and repository links below remain available.

[![GitHub statistics](https://github-readme-stats.vercel.app/api?username=anuraag55-git&show_icons=true&count_private=false&bg_color=080808&title_color=D6AD60&text_color=F1F1F1&icon_color=B82032&ring_color=151515&hide_border=true)](https://github.com/anuraag55-git?tab=repositories)

| Audited snapshot — 2026-12-26 | Value |
|---|---:|
| Public repositories | 6 |
| Project repositories | 5 |
| Primary implementation stack | Python and Power BI |
| Licensed repositories | 1 |

[Open the live repository list on GitHub](https://github.com/anuraag55-git?tab=repositories)

## Contribution Visualization

> The live graph is an external visualization. GitHub is the reliable fallback when the external service is unavailable.

[![GitHub contribution activity](https://ghchart.rshah.org/B82032/anuraag55-git)](https://github.com/anuraag55-git?tab=overview)

[Open contribution activity on GitHub](https://github.com/anuraag55-git?tab=overview)

<details>
<summary>Static fallback</summary>

![Static fallback explaining where to find live contribution data](assets/contribution-fallback.svg)

</details>

## Contact

- **GitHub:** [@anuraag55-git](https://github.com/anuraag55-git)
- **Portfolio:** [Featured projects](#featured-projects)

<div align="center">

![Crimson and gold ring divider](assets/ring-divider.svg)

**Build with purpose. Document with honesty.**

</div>
