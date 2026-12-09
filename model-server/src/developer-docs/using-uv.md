# Using uv

These commands assume you are running them from the repository root.

## Install dependencies

Install [uv](https://docs.astral.sh/uv/) and use the project's pinned Python
version (`3.12`). Create or update the virtual environment and lockfile with:

```bash
uv sync
```

The default sync installs the project and development dependencies. Include
the optional backend and ML dependencies when needed:

```bash
uv sync --extra backend
uv sync --extra ml
```

You can combine both extras:

```bash
uv sync --extra backend --extra ml
```

## Run the API

The backend extra provides FastAPI and Uvicorn. Install it before starting the
server:

```bash
uv sync --extra backend
```

Then start the FastAPI application in reload mode:

```bash
uv run uvicorn model_server.api.main:app --reload
```

The API is then available at `http://127.0.0.1:8000`.

If your editor reports `Import "fastapi" could not be resolved`, make sure
the backend extra is installed and that the editor is using this project's
`.venv` interpreter:

```bash
uv sync --extra backend
```

In Zed, use the status-bar toolchain selector or the `toolchain: select`
command and choose this project's `.venv`. If it is not listed, add the
toolchain manually using `./.venv/bin/python`. Restart the language server
with `editor: restart language server` if the warning remains.

## Run other modules

Run the core module with:

```bash
uv run python -m model_server.core.main
```

Run the ML module after installing its optional dependencies:

```bash
uv sync --extra ml
uv run python -m model_server.ml.main
```

If you need both the API and ML dependencies, install both extras together:

```bash
uv sync --extra backend --extra ml
```

## Run checks

Run tests and linting through the uv-managed environment:

```bash
uv run pytest
uv run ruff check .
```
