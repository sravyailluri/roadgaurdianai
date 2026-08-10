# Highway Accident Detection System

A compact multi-modal highway accident detection workspace that combines streaming audio ingestion, a lightweight 1D CNN classifier, late-fusion scoring, and structured emergency alerts.

## Setup

1. Create and activate a virtual environment.
2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Authenticate with Hugging Face if you want to stream the dataset:

```bash
huggingface-cli login
```

4. Run the demo:

```bash
python main.py
```

## What it does

- Streams the Hugging Face dataset `mesolitica/AudioSet-Audio-Instructions` through a PyTorch `IterableDataset`.
- Resamples audio to 16 kHz and converts it into fixed 1-second tensors.
- Runs an efficient 1D CNN to estimate accident-related audio classes.
- Fuses audio and vision confidence into a final emergency decision.
- Emits structured logs when an alert threshold is exceeded.

## Project Layout

- `data/dataset_loader.py` - streaming dataset loader
- `models/audio_classifier.py` - lightweight audio classifier
- `pipeline/fusion_engine.py` - late-fusion accident detection pipeline
- `utils/alert_system.py` - validated alert dispatch and logging
- `main.py` - executable demo script
