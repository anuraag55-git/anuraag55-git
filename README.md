<div align="center">

![Popuri Anuraag — cinematic developer portfolio](assets/hero-banner.svg)

**Building thoughtful AI systems, data products, and useful software.**

**AI Engineering · Agentic Systems · Data Science · Software Development**

</div>

## About

I'm **Popuri Anuraag**, a computer science and data science student interested in building useful AI systems, developer tools, and data products. My work spans multi-agent orchestration, desktop automation, machine learning, computer vision, and business analytics.

I value practical engineering, clear architecture, reproducible setup instructions, and honest explanations of what a system does today—including its limitations.

## Technology

| Area | Tools used across my projects |
|---|---|
| Languages | Python, SQL |
| AI / ML | LangGraph, LangChain, Groq, Gemini, XGBoost, scikit-learn, SHAP |
| Data | Pandas, NumPy, Chroma, SQLite |
| Backend | FastAPI, Flask |
| Interfaces | Next.js, TypeScript, Streamlit, PySide6, Gradio |
| Analytics | Power BI, Power Query, DAX |
| Other | OpenCV, Music21, Git |

## Projects

Each project is presented on equal footing. The diagrams below are explanatory illustrations; screenshots are linked only where genuine repository images are available.

### AEGIS — AI-Enabled Guardian for Intelligent Surveillance

**Evidence-grounded drone security intelligence**

AEGIS processes recorded video into timestamped visual observations, combines those observations with a separate simulated telemetry stream, evaluates deterministic safety rules, and provides an analyst interface for reviewing evidence.

- **Stack:** Python, FastAPI, OpenCV, SQLite, Next.js
- **Engineering focus:** Video ingestion, frame sampling, evidence persistence, rule-based alerts, scoped analyst retrieval.
- **Important boundary:** Telemetry is simulated; no live aircraft is connected. Vision processing depends on configured external providers.
- **Access:** Private repository; public demo and engineering walkthrough are linked in the project documentation.

[Public application](https://aegis-frontend-8m17.onrender.com) · [Engineering report](https://drive.google.com/file/d/10xNgQXmkIn7MmPD63c0U0bFyZMvFhIWs/view?usp=drive_link) · [Demo walkthrough](https://drive.google.com/file/d/14kNoEfRsPoDtU4oZpxxemJk1mMwyCkeF/view?usp=drive_link)

### AeroMind — Multi-Agent Inspection Intelligence

![AeroMind project illustration](assets/project-aeromind.svg)

A LangGraph workflow routes inspection requests to specialist agents for knowledge retrieval, mock image analysis, simulated mission operations, and safety validation. A local RAG pipeline indexes inspection and safety documents.

- **Stack:** Python, LangGraph, LangChain, Chroma, Gradio
- **Engineering focus:** Agent routing, retrieval-augmented generation, tool boundaries, state and safety checks.
- **Simulation boundary:** Drone state, missions, waypoints, and operations are simulated; the local vision agent is a mock.

[Source code](https://github.com/anuraag55-git/aeromind-multi-agent) · [Demo media](https://github.com/anuraag55-git/aeromind-multi-agent/tree/main/media)

### JARVIS — Personal AI Desktop Assistant

![JARVIS project illustration](assets/project-jarvis.svg)

A Windows desktop assistant combining voice interaction, a PySide6 interface, LLM-backed command handling, screen context, and computer-control workflows.

- **Stack:** Python, PySide6, Groq, OCR / screen intelligence, Windows integrations
- **Engineering focus:** Observe → reason → act → verify workflows, bounded execution, contextual commands, and safety checks.

[Source code](https://github.com/anuraag55-git/Repository-name-Jarvis-AI-Assistant)

### HouseAI — Explainable House Price Prediction

![HouseAI project illustration](assets/project-houseai.svg)

A machine-learning application that trains an XGBoost regression model on property data and serves predictions through Streamlit, with SHAP explanations to help interpret individual predictions.

- **Stack:** Python, Pandas, scikit-learn, XGBoost, Streamlit, SHAP
- **Engineering focus:** Data preparation, categorical encoding, model training, inference, and explainability.

[Source code](https://github.com/anuraag55-git/house-price-ml)

### Marketing Campaign Performance Analytics

![Marketing analytics project illustration](assets/project-marketing.svg)

A Power BI report for exploring campaign spend, revenue, ROI, click-through rate, conversion performance, platforms, audience segments, and regional outcomes.

- **Stack:** Power BI, Power Query, DAX
- **Engineering focus:** Data transformation, KPI definitions, interactive filtering, and business-facing visual analytics.

**Genuine report screenshots**

| Campaign overview | Platform and funnel |
|---|---|
| ![Campaign overview dashboard](https://raw.githubusercontent.com/anuraag55-git/marketing-campaign-performance-powerbi/main/Campaign-Overview.png.png) | ![Platform and funnel dashboard](https://raw.githubusercontent.com/anuraag55-git/marketing-campaign-performance-powerbi/main/Platform-Funnel.png.png) |

[Source report and PBIX](https://github.com/anuraag55-git/marketing-campaign-performance-powerbi)

### NeuroBeats — MIDI Generation Prototype

![NeuroBeats project illustration](assets/project-neurobeats.svg)

A Flask application that creates downloadable MIDI output using Music21 and locally available note data. The repository includes model-weight files, but the current Flask route should be understood according to the implementation documented in its README—not assumed to be an active LSTM inference pipeline.

- **Stack:** Python, Flask, Music21, NumPy
- **Engineering focus:** Browser workflow, note preparation, MIDI stream generation, and downloadable output.

[Source code](https://github.com/anuraag55-git/neuro-beats)

## GitHub

[![GitHub stats](https://github-readme-stats.vercel.app/api?username=anuraag55-git&show_icons=true&bg_color=080808&title_color=D6AD60&text_color=F1F1F1&icon_color=B82032&hide_border=true)](https://github.com/anuraag55-git?tab=repositories)

[View all repositories](https://github.com/anuraag55-git?tab=repositories) · [View contribution activity](https://github.com/anuraag55-git?tab=overview)

<div align="center">

![Crimson and gold ring divider](assets/ring-divider.svg)

**Build with purpose. Document with honesty.**

</div>
