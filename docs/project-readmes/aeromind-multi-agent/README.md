<p align="center">
  <img src="assets/project-banner.jpg" alt="AeroMind original decorative multi-agent artwork" width="100%">
</p>

<div align="center">
  <h1>AeroMind</h1>
  <h3>Multi-Agent Autonomous Inspection Intelligence</h3>
  <p><strong>LangGraph · RAG · tool calling · safety-aware simulation</strong></p>
  <p><sub>Original decorative project artwork. No real drone or hardware is connected.</sub></p>
</div>

## Overview

AeroMind is a Python prototype for coordinating simulated drone and site-inspection workflows. A LangGraph application routes operator requests to specialist agents for knowledge retrieval, mock image analysis, mission operations and safety validation.

**Problem statement:** an inspection assistant needs to combine procedural knowledge, tool-driven actions and operator safeguards without implying control of real aircraft.

> **Simulation disclaimer:** drone status, locations, missions, waypoints, image capture and operational actions are simulated. This project is not certified aviation software and must not be used to control real drones.

## Key features

- LangGraph graph with a mission router and knowledge, vision, mission and safety specialists.
- Retrieval over six committed inspection and safety Markdown documents.
- Chroma vector-store retrieval when an embedding API is configured, plus a local keyword fallback for offline tests.
- Simulated drone status, battery, location, mission, waypoint, capture, return-to-home, abort and operator-alert tools.
- Safety checks for battery thresholds, low-altitude waypoints and operator approval.
- `MemorySaver` checkpoints keyed by `thread_id`; simulated mission state is also stored in a local session JSON file.
- Gradio chat interface and an interactive CLI.

## Architecture

```mermaid
flowchart TD
    U[Operator request] --> R[Mission router]
    R --> K[Knowledge agent]
    R --> V[Vision agent]
    R --> M[Mission agent]
    R --> S[Safety agent]
    K --> D[(Inspection documents)]
    D --> C[Chroma / keyword retrieval]
    C --> K
    V --> X[Mock image analyser]
    M --> Q[Simulated drone tools]
    S --> A[Safety validation]
    K --> H[Human checkpoint]
    V --> H
    M --> H
    S --> H
    H --> U
```

The graph is compiled with `MemorySaver`. Agent responses return to a human node so the next operator message can continue the session.

## Workflow and safety

```mermaid
sequenceDiagram
    participant O as Operator
    participant R as Router
    participant T as Specialist / tool
    participant S as Safety validation
    O->>R: Request inspection action
    R->>T: Route to specialist
    T->>S: Validate proposed action
    alt Approved
        S->>T: Execute simulated tool
    else Approval required
        S->>O: Request operator approval
    else Rejected
        S->>O: Explain rejection / recommend RTH
    end
    T-->>O: Return response and simulation state
```

The implemented simulation uses battery and altitude checks as examples. These rules are demonstration logic, not aviation safety certification.

## Technology stack

| Technology | Implemented role |
|---|---|
| Python | Application, tools, simulation and tests |
| LangGraph | Graph orchestration, checkpoints and interrupts |
| LangChain / LangChain Core | Agents, tools and document processing |
| Chroma | Optional vector retrieval with API embeddings |
| Gradio | Browser chat interface |
| OpenAI-compatible API | LLM routing and responses when configured |
| Markdown documents | Inspection and safety knowledge base |

## Repository structure

```text
aeromind-multi-agent/
├── src/app/
│   ├── ai_chat_bot.py          # Gradio interface
│   ├── multi_agent_service.py  # LangGraph graph and tools
│   ├── drone_simulator.py      # Simulated mission state
│   ├── knowledge_base.py       # RAG and keyword fallback
│   ├── llm_config.py           # API configuration
│   ├── vision.py               # Mock image analysis
│   └── data/knowledge/         # Six source documents
├── tests/                      # Mission, RAG, routing and safety tests
├── media/                      # Existing demo recordings; see media audit
├── assets/project-banner.jpg   # Original decorative artwork
└── src/app/requirements.txt
```

## Installation and configuration

### Prerequisites

- Python 3.10 or later
- `pip`
- An OpenAI-compatible LLM API key for chat and agent routing
- Optional embedding API access for Chroma retrieval; keyword fallback is available for retrieval tests

### 1. Clone and install

```bash
git clone https://github.com/anuraag55-git/aeromind-multi-agent.git
cd aeromind-multi-agent
python -m venv .venv
source .venv/bin/activate          # Windows PowerShell: .venv\\Scripts\\Activate.ps1
pip install -r src/app/requirements.txt
```

### 2. Set environment variables

| Variable | Required | Purpose |
|---|---|---|
| `LLM_API_KEY` or `OPENAI_API_KEY` | Yes for chat/routing | API key for the selected OpenAI-compatible provider |
| `LLM_API_BASE` | No | Custom or local OpenAI-compatible endpoint |
| `LLM_MODEL` | No | Defaults to `gpt-4o-mini` |
| `EMBEDDING_MODEL` | No | Defaults to `text-embedding-3-small` |

Keep credentials in the environment or a local ignored `.env` file. Do not commit API keys.

## Run

### Gradio interface

```bash
cd src/app
python ai_chat_bot.py
```

Open the local URL printed by Gradio.

### Interactive CLI

```bash
cd src/app
python multi_agent_service.py
```

Example requests include:

- “What is the current simulated drone battery?”
- “Create an inspection mission for the warehouse.”
- “What are the return-to-home procedures?”
- “Is it safe to continue the mission?”
- “Return the simulated drone to base.”

Image analysis is a **mock implementation**, not a production vision model.

## Tools and API surface

| Tool | Purpose |
|---|---|
| `get_drone_status` | Read simulated drone and mission state |
| `get_battery_level` | Read simulated battery status |
| `get_drone_location` | Read simulated site/location |
| `search_inspection_knowledge` | Retrieve RAG or keyword-fallback context |
| `create_inspection_mission` | Create a simulated mission |
| `set_waypoint` | Add a simulated waypoint with safety checks |
| `capture_inspection_image` | Simulate image capture |
| `initiate_return_to_home` | Simulate return to base |
| `abort_mission` | Abort the simulated mission |
| `alert_operator` | Issue an operator alert |
| `analyze_inspection_image` | Run the mock local image analyser |

## Verification

The audit was run on Linux with Python 3.11.2 and the dependencies from `src/app/requirements.txt`.

```text
OPENAI_API_KEY=test-key pytest tests -v
12 passed, 1 failed, 4 warnings
```

The failing test was `tests/test_rag.py::test_rag_search_returns_results`: the environment could not download the external `cl100k_base.tiktoken` encoding. The other 12 tests passed, including mission, routing, safety and knowledge-document checks. A real provider key was not used, and no external LLM inference is claimed.

As a separate offline check, the RAG test module was run with both API-key variables unset:

```text
env -u LLM_API_KEY -u OPENAI_API_KEY pytest tests/test_rag.py -q
3 passed
```

This verifies the local keyword-fallback retrieval path. Running the entire suite without a key is not supported by the current import-time LLM configuration, which requires an API key during test collection.

Run the suite locally with your own configuration:

```bash
pytest tests/ -v
```

### Demo media audit

The existing `media/demo-chatbot.gif` and `media/demo-cli.gif` files were inspected. Their visible content is a generic smart-home product conversation, not an AeroMind drone mission. They are retained in the repository but **not presented as verified AeroMind demonstration evidence** in this README or the profile.

## Limitations

- No real drone, hardware or aircraft telemetry integration.
- Vision analysis uses filename heuristics and mock responses.
- Chat and agent routing require an external LLM API.
- Chroma retrieval can require network access for embeddings and tokenizer data.
- Conversation checkpoints are in memory and do not persist across process restarts; mission state uses local session JSON.
- The current simulation supports one drone per session.
- Existing GIF media does not match the AeroMind use case.

## Future improvements

- Add a verified AeroMind-specific UI recording and mission output.
- Replace mock vision with an explicitly configured vision-language model.
- Add persistent checkpoint storage and offline embedding options.
- Expand automated safety scenarios and CI coverage.
- Introduce explicit telemetry interfaces before any future hardware work.

## License and attribution

See [LICENSE.md](LICENSE.md). The orchestration pattern acknowledges Microsoft's [Azure Cosmos DB LangGraph multi-agent sample](https://github.com/AzureCosmosDB/multi-agent-langgraph), licensed under MIT.
