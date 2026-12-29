#!/usr/bin/env bash
# One-command publisher for Hugging Face Datasets & Kaggle Datasets (5 CC-BY-4.0 summary CSVs only)
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

if [[ -n "${HF_TOKEN:-}" ]]; then
  echo "Publishing benchmark subset to Hugging Face Datasets..."
  STAGE_HF="$(mktemp -d)"
  cp "$ROOT_DIR/huggingface/README.md" "$STAGE_HF/README.md"
  mkdir -p "$STAGE_HF/data"
  cp "$ROOT_DIR"/data/*.csv "$STAGE_HF/data/"
  cp "$ROOT_DIR/CITATION.cff" "$ROOT_DIR/SPECIFICATION.md" "$STAGE_HF/"
  python3 -m pip install -q huggingface_hub
  HF_STAGE="$STAGE_HF" python3 -c '
import os
from huggingface_hub import HfApi
api = HfApi(token=os.environ["HF_TOKEN"])
repo_id = os.environ.get("HF_DATASET_REPO", "sezexplorer/global-sez-benchmarks-2026")
api.create_repo(repo_id=repo_id, repo_type="dataset", exist_ok=True)
api.upload_folder(folder_path=os.environ["HF_STAGE"], repo_id=repo_id, repo_type="dataset")
print("Published Hugging Face Dataset: https://huggingface.co/datasets/" + repo_id)
'
  rm -rf "$STAGE_HF"
else
  echo "Skipping Hugging Face (set HF_TOKEN to publish)."
fi

if [[ -n "${KAGGLE_USERNAME:-}" && -n "${KAGGLE_KEY:-}" ]]; then
  echo "Publishing benchmark subset to Kaggle Datasets..."
  STAGE_KG="$(mktemp -d)"
  cp "$ROOT_DIR/dataset-metadata.json" "$STAGE_KG/"
  cp "$ROOT_DIR"/data/*.csv "$STAGE_KG/"
  python3 -m pip install -q kaggle
  kaggle datasets create -p "$STAGE_KG" --dir-mode zip
  rm -rf "$STAGE_KG"
else
  echo "Skipping Kaggle (set KAGGLE_USERNAME and KAGGLE_KEY to publish)."
fi
