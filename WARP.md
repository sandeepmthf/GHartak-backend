# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

Project snapshot
- Purpose: Backend for ghartak.
- Current structure: `src/` exists as a placeholder; runtime/framework is not yet chosen.
- From README: use git for version control; keep secrets out of VCS; place env vars in `.env` (gitignored).

Commands and workflows
At the moment there is no package manifest, build system, linter, or test runner configured in the repo. Before taking actions, detect the chosen stack and use the corresponding commands below. If none of the detection heuristics match, ask the user which stack they want and add the minimal scaffold, then update this file with concrete commands.

Stack detection heuristics
- Python: presence of `pyproject.toml`, `requirements.txt`, or `Pipfile`.
- Node.js/TypeScript: presence of `package.json`.
- Go: presence of `go.mod`.

Python (if detected)
- Create venv (if not present):
  ```bash path=null start=null
  python3 -m venv .venv && source .venv/bin/activate
  ```
- Install deps:
  ```bash path=null start=null
  pip install -r requirements.txt  # or: uv pip install -r requirements.txt
  # or, if pyproject.toml:
  pip install -e .
  ```
- Run tests (pytest):
  ```bash path=null start=null
  pytest -q
  ```
- Run a single test:
  ```bash path=null start=null
  pytest -q tests/test_<name>.py::TestClass::test_case
  ```
- Lint/format (only if tools are configured):
  ```bash path=null start=null
  ruff check . && ruff format .  # or: flake8 / black, depending on config
  ```

Node.js/TypeScript (if detected)
- Install deps:
  ```bash path=null start=null
  npm install  # or: pnpm install / yarn install
  ```
- Build (if a build script exists):
  ```bash path=null start=null
  npm run build
  ```
- Run tests (Jest/Vitest via scripts):
  ```bash path=null start=null
  npm test --silent
  ```
- Run a single test (Jest):
  ```bash path=null start=null
  npx jest path/to/file.test.ts -t "test name"
  ```
- Lint/format (only if scripts/configs exist):
  ```bash path=null start=null
  npm run lint && npm run format
  ```

Go (if detected)
- Build:
  ```bash path=null start=null
  go build ./...
  ```
- Test all:
  ```bash path=null start=null
  go test ./... -v
  ```
- Run a single test:
  ```bash path=null start=null
  go test -run ^TestName$ ./path/to/pkg -v
  ```
- Lint (if configured):
  ```bash path=null start=null
  golangci-lint run
  ```

Architecture and structure
- The repo currently contains only `src/` as an application placeholder; no runtime-specific structure or entrypoint is defined yet.
- Once the stack is selected and initial code is added, document here:
  - The main entrypoint (e.g., `src/main.py`, `src/index.ts`, or `cmd/<app>/main.go`).
  - How the application layers are organized (handlers/controllers, domain/services, data access, shared utilities).
  - Where configuration and environment loading occur.
  - Where tests live and how they map to application modules.

Operational notes for agents
- Prefer adding minimal, conventional scaffolding for the chosen stack (app entrypoint under `src/`, a test directory, and a basic linter/formatter config) before expanding features.
- Keep `.env` for local-only settings; do not print or commit secrets.
- After introducing tooling (test runner, linter, build), update the Commands section above with the exact commands from scripts/configs so future agents can run them verbatim.

Docs integration
- README highlights that the stack is not yet chosen and `src/` is a placeholder. Revisit and update this WARP.md after the initial implementation lands.
