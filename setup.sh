# SHELL SCRIPT TO QUICK PROJECT SETUP AND DEPENDENCY INSTALLATION

#!/usr/bin/env bash
set -euo pipefail

# 1. Verify uv is installed
if ! command -v uv &> /dev/null; then
    echo "Error: 'uv' is not installed. Install it via: curl -LsSf https://astral.sh | sh"
    exit 1
fi

echo "==> Entering model-server directory..."
cd model-server

# 2. Pin Python version and initialize pyproject.toml if empty
uv python pin 3.12
if [ ! -s pyproject.toml ]; then
    uv init --no-workspace --lib --name model-server
fi

# 3. Fix package structure so imports resolve cleanly (src/model_server/...)
# Note: Moving api, core, ml under src/model_server prevents top-level namespace collisions
mkdir -p src/model_server
for pkg in api core ml; do
    if [ -d "src/$pkg" ]; then
        mv "src/$pkg" "src/model_server/$pkg"
    fi
done
[ -f "src/__init__.py" ] && mv "src/__init__.py" "src/model_server/__init__.py"
touch src/model_server/__init__.py src/model_server/api/__init__.py src/model_server/core/__init__.py src/model_server/ml/__init__.py

# 4. Install dependencies by group
echo "==> Installing core dependencies..."
uv add pydantic pydantic-settings

echo "==> Installing backend serving dependencies..."
uv add --optional backend fastapi "uvicorn[standard]"

echo "==> Installing ML & video/captioning processing dependencies..."
# Includes PyTorch, Hugging Face, and audio/video utilities suited for captioning analysis
uv add --optional ml torch torchaudio transformers faster-whisper opencv-python-headless pandas numpy

echo "==> Installing development & notebook dependencies..."
uv add --dev pytest httpx ruff ipykernel jupyter

# 5. Sync everything and build the editable package
echo "==> Syncing environment and generating uv.lock..."
uv sync --all-extras

echo "==> Done! Environment is synced."
echo "Activate or run commands using: cd model-server && uv run pytest"
