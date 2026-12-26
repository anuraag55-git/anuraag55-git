<p align="center">
  <img src="assets/project-banner.jpg" alt="HouseAI original decorative mountain and regression artwork" width="100%">
</p>

<div align="center">
  <h1>HouseAI</h1>
  <h3>Explainable House-Price Prediction</h3>
  <p><strong>XGBoost · Streamlit · SHAP · Pandas · scikit-learn</strong></p>
  <p><sub>Original decorative project artwork. Real application captures are included below.</sub></p>
</div>

## Overview

HouseAI estimates house prices from property attributes through a Streamlit application. The training workflow reads `data/train.csv`, applies one-hot encoding, splits the data into training and test sets, and trains an **XGBoost regressor**. The application loads the resulting model and provides a price estimate with a SHAP explanation.

**Problem statement:** a property-price prototype should connect preprocessing, training, inference and explainability in one inspectable workflow.

## Key features

- XGBoost-based house-price regression.
- Pandas one-hot encoding for categorical features.
- Separate training and prediction components.
- Automatic training when model artifacts are missing.
- Property inputs for area, bedrooms, bathrooms, stories, parking, road access, basement, air conditioning and furnishing status.
- SHAP waterfall explanation for an individual prediction.
- Feature-importance chart.

## Dataset preview

The checked-in CSV contains a `price` target and property attributes including area, bedrooms, bathrooms, stories, road access, guest room, basement, hot-water heating, air conditioning, parking, preferred area and furnishing status.

The first source row is:

| Price | Area (sq ft) | Bedrooms | Bathrooms | Stories | Parking | Furnishing |
|---:|---:|---:|---:|---:|---:|---|
| 13,300,000 | 7,420 | 4 | 2 | 3 | 2 | Furnished |

This is a source-data example, not a model prediction. The dataset's original source, collection period and licence are not documented in the repository and should be established before production use.

## Architecture and workflow

```mermaid
flowchart TD
    A[data/train.csv] --> B[Pandas data preparation]
    B --> C[One-hot encoding]
    C --> D[Train / test split]
    D --> E[XGBoost Regressor]
    E --> F[models/model.pkl and features.pkl]
    F --> G[Streamlit application]
    G --> H[Property inputs]
    H --> I[Price estimate]
    I --> J[SHAP waterfall]
    G --> K[Feature importance]
```

## Technology stack

| Technology | Role |
|---|---|
| Python | Core implementation |
| Pandas | Data loading and feature preparation |
| scikit-learn | Train/test split |
| XGBoost | Regression model |
| Streamlit | Interactive web application |
| SHAP | Prediction explanation |
| Matplotlib | SHAP visualization |
| NumPy | Feature-importance ordering |

## Repository structure

```text
house-price-ml/
├── app/app.py                 # Streamlit interface
├── data/train.csv             # Checked-in training data
├── src/
│   ├── train.py               # Training and artifact generation
│   ├── preprocess.py          # Preprocessing helpers
│   └── predict.py             # Prediction and SHAP helpers
├── assets/
│   ├── project-banner.jpg     # Original decorative artwork
│   ├── streamlit-prediction.jpg
│   └── streamlit-prediction-full.jpg
├── models/                    # Generated locally; ignored by Git
└── requirements.txt
```

## Installation and configuration

### Prerequisites

- Python 3.10 or later
- Git and `pip`

### 1. Clone and install

```bash
git clone https://github.com/anuraag55-git/house-price-ml.git
cd house-price-ml
python -m venv .venv
source .venv/bin/activate          # Windows PowerShell: .venv\\Scripts\\Activate.ps1
pip install -r requirements.txt
```

### 2. Check the dataset

The training script expects `data/train.csv` with a target column named `price`. No external data download is required for the checked-in CSV.

### 3. Train the model

```bash
python src/train.py
```

The script creates `models/model.pkl` and `models/features.pkl`. These artifacts are generated locally and ignored by Git.

### 4. Launch the application

```bash
streamlit run app/app.py
```

Open the local URL printed by Streamlit. If model files are missing, the app attempts to run the training script automatically.

## Python API surface

`src/predict.py` exposes small helper functions for local use:

| Function | Purpose |
|---|---|
| `prepare_input(user_input_dict)` | Align a property record to the trained feature columns |
| `predict_price(input_df)` | Return one model prediction |
| `get_shap_values(input_df)` | Compute SHAP values for the prepared input |

The module loads `models/model.pkl` and `models/features.pkl` at import time, so train the model first. Only load pickle artifacts from a trusted source.

## Real application output

The following is a genuine capture from the running Streamlit app on **26 Dec 2026**, using the default example inputs. The displayed estimate was `₹5375121.5`; it is an illustrative model output, not a guaranteed property valuation.

![Actual HouseAI Streamlit prediction and SHAP explanation](assets/streamlit-prediction.jpg)

The full capture also includes the feature-importance chart:

![Full actual HouseAI Streamlit capture](assets/streamlit-prediction-full.jpg)

### Training smoke-test result

```text
$ python src/train.py
Model Score: 0.5090190172195435
```

This is the estimator's `score()` result on one held-out split (R²), **not a guaranteed real-world accuracy figure**. The training script does not set a fixed random seed, so the split and score can vary between runs.

## Verification

No automated test suite is present in this repository. The audit performed these executable checks:

- Training completed and wrote both model artifacts.
- The Streamlit page loaded successfully.
- The **Predict Price** action produced a real estimate and SHAP waterfall.
- The feature-importance chart rendered from the trained model.

## Limitations

- Dataset provenance, licence and collection period are undocumented.
- The train/test split is not seeded, making results non-repeatable.
- A single held-out R² score is not a complete evaluation; MAE, RMSE and a baseline comparison are still needed.
- The form does not expose every training column; missing one-hot fields are filled by the current input-preparation helper.
- Pickle model artifacts should only be loaded from trusted sources.
- The application is a prototype, not a validated real-estate valuation system.

## Future improvements

- Document the dataset source, schema, licence and collection period.
- Add a fixed random seed and repeatable MAE, RMSE and R² evaluation.
- Compare against a simple baseline and validate unexpected inputs.
- Add automated tests for preprocessing, prediction alignment and SHAP output.
- Replace unsafe artifact assumptions with an explicit, versioned model-loading strategy.
