# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

Project snapshot
- Purpose: Backend for GharTak hyperlocal grocery delivery platform.
- Stack: Node.js with Express.js (ES Modules)
- Current structure: Full REST API with orders, payments, AI features, and vendor management
- From README: use git for version control; keep secrets out of VCS; place env vars in `.env` (gitignored).

Commands and workflows
The stack is now **Node.js with Express.js**. Use the commands below for all operations.

Stack: Node.js/Express
- Runtime: Node.js 16+
- Package manager: npm
- Module system: ES Modules (import/export)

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

Node.js/Express Commands
- Install deps:
  ```bash path=null start=null
  npm install
  ```
- Start development server (with auto-reload):
  ```bash path=null start=null
  npm run dev
  ```
- Start production server:
  ```bash path=null start=null
  npm start
  ```
- Run tests:
  ```bash path=null start=null
  npm test
  ```
- Check server health:
  ```bash path=null start=null
  curl http://localhost:5000/health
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
- **Entrypoint**: `src/server.js` - Main Express server setup
- **Controllers**: `src/controllers/` - Business logic for orders, payments, AI, vendors
- **Routes**: `src/routes/` - API endpoint definitions with validation
- **Middleware**: `src/middleware/` - Error handling and custom middleware
- **Data Storage**: In-memory Maps (replace with database for production)
- **Configuration**: `.env` file for secrets (RAZORPAY, OPENAI keys)

### API Structure
- `/health` - Health check
- `/api/orders` - Order management
- `/api/payment` - Payment processing (Razorpay + COD)
- `/api/ai` - AI features (chat, recommendations, analytics)
- `/api/vendors` - Vendor and product APIs

### Key Features
1. **Order Management** - Create, track, update orders
2. **Razorpay Integration** - Online payment processing
3. **OpenAI Chat** - AI assistant for customer queries
4. **Vendor Analytics** - Sales insights and demand prediction
5. **Product Recommendations** - AI-powered suggestions

Operational notes for agents
- Stack is now fully configured with Express.js
- Keep `.env` for local-only settings; do not print or commit secrets
- Before testing payments: ensure RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET are in .env
- Before testing AI chat: ensure OPENAI_API_KEY is in .env
- Data is stored in-memory; suggest database integration for production
- All routes use input validation with express-validator
- Error handling is centralized in middleware/errorHandler.js

Docs integration
- README now documents the complete Node.js/Express API
- All endpoints, features, and setup instructions are documented
- Environment variables are documented in .env.example
