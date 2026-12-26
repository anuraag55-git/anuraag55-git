<p align="center">
  <img src="assets/project-banner.jpg" alt="JARVIS original decorative desktop assistant artwork" width="100%">
</p>

<div align="center">
  <h1>JARVIS</h1>
  <h3>Personal AI Desktop Assistant for Windows</h3>
  <p><strong>PySide6 · Groq · voice interaction · bounded desktop automation</strong></p>
  <p><sub>Original decorative project artwork. This is not a runtime screenshot.</sub></p>
</div>

## Overview

JARVIS is a Windows desktop assistant that combines voice or graphical input with command routing, contextual memory, screen context and computer-aware task workflows.

**Problem statement:** desktop automation is more useful when an assistant can observe context, plan bounded actions and verify results instead of executing an uncontrolled sequence of commands.

## Key capabilities

### Desktop interface

- PySide6 graphical interface with assistant states and an animated core.
- Live clock and system information panels.
- Conversation transcript and multi-step task-progress display.

### Agentic workflow

- **Observe → Reason → Act → Verify** task orchestration.
- Bounded task execution, retries and action limits.
- Pre-action observation and post-action verification.
- Target resolution for screen-based actions.

### Screen and desktop intelligence

- Screen text extraction and OCR modules.
- Active-window and application-title detection.
- Text search and target resolution.
- Optional vision-assisted workflows when a compatible endpoint is configured.

### Implemented integrations

- Browser search and application launching/switching.
- Spotify playback and volume controls where the desktop session supports them.
- System information queries, memory and reminder workflows.
- Voice input through the project's listener/speech modules.

### Safety and privacy

- Guardrails around destructive system operations.
- Confirmation flows for shutdown and restart actions.
- Bounded retries and execution limits.
- API credentials remain in local environment variables; `.env` is ignored.

## Architecture

```mermaid
flowchart TD
    A[Voice or GUI input] --> B[Command router]
    B --> C[Intent and context resolution]
    C --> D[Task agent]
    D --> E[Observe screen and context]
    E --> F[Plan and act]
    F --> G[Verify result]
    G --> H[Assistant response]
    E --> I[OCR / screen vision]
    F --> J[Computer and application control]
    D --> K[Safety bounds and confirmation]
    K --> F
```

Direct commands can use the corresponding system, application, memory or media handlers without entering the multi-step task agent.

## Technology stack

| Technology | Implemented role |
|---|---|
| Python | Application and orchestration |
| PySide6 / Qt | Desktop interface |
| Groq API | LLM-backed reasoning when configured |
| OCR and screen-vision modules | Screen context extraction |
| Windows integrations | Desktop, application and system interaction |
| Spotify integration | Optional media controls |

## Repository structure

```text
Repository-name-Jarvis-AI-Assistant/
├── main.py                     # Application entry point
├── ai_brain.py                 # Groq-backed reasoning
├── command_router.py           # Intent routing
├── task_agent.py               # Multi-step task orchestration
├── task_execution.py           # Bounded action execution
├── computer_control.py         # Windows computer control
├── screen_ocr.py               # Screen text extraction
├── screen_vision.py            # Optional vision workflows
├── memory.py                   # Contextual memory
├── commands.py                 # Command handlers
├── gui/                        # PySide6 interface components
├── assets/
│   ├── project-banner.jpg      # Original decorative artwork
│   └── logo-preview.jpg        # Optimized committed orb artwork
├── .env.example                # Safe configuration template
└── test_*.py                   # Regression and verification scripts
```

## Installation

### Prerequisites

- Windows 10 or Windows 11
- Python 3.10 or later
- Git
- API credentials for the integrations you intend to use
- Microphone, speaker and installed applications required by the features you enable

### 1. Clone and create an environment

```powershell
git clone https://github.com/anuraag55-git/Repository-name-Jarvis-AI-Assistant.git
cd Repository-name-Jarvis-AI-Assistant
py -m venv .venv
.\.venv\Scripts\Activate.ps1
```

### 2. Install dependencies

```powershell
python -m pip install -r requirements.txt
```

Some dependencies and integrations are Windows-specific. Use the Windows environment rather than treating a Linux installation as a supported runtime.

### 3. Configure environment variables

```powershell
Copy-Item .env.example .env
```

| Variable | Required | Purpose |
|---|---|---|
| `GROQ_API_KEY` | For AI reasoning | Groq API credential |
| `SPOTIFY_CLIENT_ID` | Optional | Spotify integration |
| `SPOTIFY_CLIENT_SECRET` | Optional | Spotify integration |
| `SPOTIFY_REDIRECT_URI` | Optional | Spotify OAuth callback |

Keep the resulting `.env` local and ignored. Never commit credentials.

## Run

```powershell
python main.py
```

Use the desktop interface to enter commands or interact through the configured voice workflow. Review optional integrations before enabling computer control.

## Input and command surface

| Input / module | Implemented purpose |
|---|---|
| Voice listener | Speech-to-text command input |
| GUI input | Typed desktop commands and task progress |
| Command router | Maps natural-language intent to handlers |
| Task agent | Observes, plans, acts and verifies multi-step work |
| Screen modules | Extracts context and resolves targets |
| System / application modules | Performs authorized desktop actions |
| Memory / reminders | Maintains contextual information and scheduled tasks |

## Visual evidence

![Optimized committed JARVIS orb artwork](assets/logo-preview.jpg)

This is an optimized copy of artwork already committed to the repository. **It is not a capture of the running desktop application.** A genuine Windows UI screenshot was not available in the Linux audit environment, so none is fabricated here.

## Verification

The current checkout was checked on Linux with Python 3.11.2:

```text
python3 -m compileall -q .
# Exit code 0: all Python source files compiled successfully.
```

A full `unittest` discovery attempt was not a valid Windows regression run: it encountered 14 import errors because Windows-only modules such as `win32api` and `winreg` are unavailable on Linux. Several `test_*.py` files are executable scripts rather than `unittest` test cases. **No current “123 passing” or equivalent pass count is claimed.**

Run the regression suite on a configured Windows machine and record the result for that environment:

```powershell
python -m compileall .
python -m unittest discover -p "test_*.py"
```

For a reliable CI signal, the Windows test command should be supplemented with the project's executable verification scripts and a real desktop smoke test.

## Limitations

- Windows-only system integrations; not a cross-platform application.
- Voice, OCR, Spotify and computer-control behavior depends on local hardware, permissions and installed software.
- Some visual-analysis workflows require a configured vision-capable endpoint.
- No verified running-window capture is included.
- The full Windows regression suite was not executed in this Linux audit.

## Future improvements

- Capture genuine Windows UI screenshots and a short demonstration recording.
- Add Windows CI with an explicit, reproducible test command and pass count.
- Convert executable verification scripts into a consistent automated test suite.
- Document every supported command and environment variable in a quick-reference guide.
- Add platform and dependency compatibility checks.
