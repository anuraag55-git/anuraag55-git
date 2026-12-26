<p align="center">
  <img src="assets/project-banner.jpg" alt="NeuroBeats original decorative musical waveform artwork" width="100%">
</p>

<div align="center">
  <h1>NeuroBeats</h1>
  <h3>Flask-Based Programmatic MIDI Generation Prototype</h3>
  <p><strong>Flask · Music21 · NumPy · downloadable MIDI</strong></p>
  <p><sub>Original decorative project artwork. The interface capture and MIDI example below are real outputs.</sub></p>
</div>

## Overview

NeuroBeats is a small Flask web application that presents a browser form and returns a downloadable MIDI file.

**Problem statement:** explore programmatic music generation through a simple web route without implying a trained neural model that the current code does not run.

> **Current implementation:** the `/generate` route selects notes from the local `note_data.pkl` list (or a fallback list), creates a Music21 MIDI stream and returns `generated.mid`. It does **not** load or run an LSTM/TensorFlow inference pipeline, and it does not parse the uploaded file.

## How the current application works

```mermaid
flowchart TD
    A[Open Flask page] --> B[Submit music form]
    B --> C[Load local note_data.pkl if available]
    C --> D[Use fallback note names if needed]
    D --> E[Randomly select 100 notes with NumPy]
    E --> F[Create Music21 MIDI stream]
    F --> G[Return generated.mid download]
```

## Key features

- Flask browser interface and generation route.
- MIDI generation using Music21.
- Local note list loaded from `note_data.pkl` when available.
- Fallback note names if the note data is absent or unusable.
- Downloadable `generated.mid` output with a 100-note sequence.
- Genuine example output and metadata in `assets/`.

## Technology stack

| Technology | Current role |
|---|---|
| Python | Application logic |
| Flask | Web server and routes |
| Music21 | Creating and writing MIDI streams |
| NumPy | Random note selection |
| TensorFlow | Listed dependency; not invoked by the current generation route |
| PrettyMIDI / SoundFile | Listed dependencies; not directly used by the current route |

## Repository structure

```text
neuro-beats/
├── app.py                         # Flask routes and MIDI generation
├── templates/
│   ├── index.html                 # Browser form
│   └── player.html                # Existing, not routed by app.py
├── static/style.css
├── note_data.pkl                  # Local note data read by the app
├── music_weights.h5               # Present but not loaded by current route
├── assets/
│   ├── project-banner.jpg         # Original decorative artwork
│   ├── flask-ui.jpg               # Genuine running-page capture
│   ├── example-generated.mid      # Genuine route output
│   └── example-generation.json    # Output metadata and hash
├── requirements.txt
└── Procfile
```

## Installation and configuration

### Prerequisites

- Python 3.10 or later
- Git and `pip`

### 1. Clone and create an environment

```bash
git clone https://github.com/anuraag55-git/neuro-beats.git
cd neuro-beats
python -m venv .venv
source .venv/bin/activate          # Windows PowerShell: .venv\\Scripts\\Activate.ps1
```

### 2. Install dependencies

For the **current MIDI route only**, the minimal dependencies are:

```bash
pip install flask numpy music21
```

The repository's full `requirements.txt` also lists TensorFlow, PrettyMIDI, SoundFile and Gunicorn. Install it with `pip install -r requirements.txt` only if you need that broader historical dependency set; those packages are not required by the current `/generate` implementation.

No environment variables or API keys are required by the current route.

## Run

```bash
python app.py
```

Open the local address printed by Flask (by default `http://127.0.0.1:5000`). The app enables Flask debug mode when run directly; use it only for local development.

## HTTP API

| Route | Method | Current behavior |
|---|---|---|
| `/` | GET | Render the NeuroBeats browser form |
| `/generate` | POST | Generate a local-note MIDI sequence and return it as an attachment |

Example request:

```bash
curl -X POST http://127.0.0.1:5000/generate \
  -F "file=@assets/example-generated.mid" \
  -o generated.mid
```

The form includes a required file input, but the current backend **ignores that upload**. Generation uses the local note list instead.

## Real application evidence

![Actual NeuroBeats Flask interface](assets/flask-ui.jpg)

The page was captured from the running Flask app on **26 Dec 2026**. The route smoke test produced:

```text
GET /          -> 200 text/html
POST /generate -> 200 audio/midi
Content-Disposition: attachment; filename=generated.mid
Output size: 964 bytes
Sequence length: 100 notes
```

A genuine generated example is included:

- [Download `example-generated.mid`](assets/example-generated.mid)
- [View generation metadata and SHA-256](assets/example-generation.json)

The example was generated from local note data; it is not an LSTM output.

## Verification

No automated test suite is present. The audit performed these executable checks:

- Loaded the local note data and generated a 100-note sequence.
- Wrote a valid MIDI file through Music21.
- Received `200` from `GET /`.
- Received `200`, `audio/midi`, and an attachment from `POST /generate`.

## Limitations

- No LSTM inference is connected to the current route.
- Uploaded MIDI files are not read or validated.
- Generation is random selection from a local note list, not a trained sequence model.
- Flask debug mode is enabled for direct execution and is unsuitable for public production deployment.
- `templates/player.html` is not routed by the current `app.py`; no audio-preview workflow is claimed.
- `music_weights.h5` is present but unused by the current implementation.

## Future improvements

- Connect a documented, trained sequence model if LSTM generation is intended.
- Parse and validate uploaded MIDI files instead of ignoring the form input.
- Document the training dataset, preprocessing and model architecture.
- Add deterministic generation controls such as sequence length and temperature.
- Add automated route and MIDI-output tests.
- Disable debug mode for any deployed environment.
