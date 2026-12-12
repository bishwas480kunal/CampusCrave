# CampusPulse AI — Step 1
Independent hackathon project. Not an official Swiggy service.

## Prerequisites
Node 22 LTS, npm 10+, Python 3.12, Git. From repository root run `npm install` (generates package-lock.json; commit it).

### Windows PowerShell
```powershell
Copy-Item apps/web/.env.example apps/web/.env.local
Copy-Item services/backend/.env.example services/backend/.env
cd services/backend
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -e '.[dev]'
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000
```
Open a second terminal at repository root: `npm run dev`.

### macOS / Linux
```bash
cp apps/web/.env.example apps/web/.env.local
cp services/backend/.env.example services/backend/.env
cd services/backend
python3.12 -m venv .venv
.venv/bin/python -m pip install -e '.[dev]'
.venv/bin/python -m uvicorn app.main:app --reload --port 8000
```
Open a second terminal at repository root: `npm run dev`.

### URLs
- http://localhost:3000 — landing
- http://localhost:3000/dashboard — actual health fetch, planned feature cards
- http://localhost:3000/api/health — same-origin health proxy
- http://127.0.0.1:8000/api/v1/health — API
- http://127.0.0.1:8000/docs — Swagger

### Checks
From root: `npm run lint`, `npm run typecheck`, `npm run build`. From backend: `.venv/bin/python -m pytest -q` (Windows: `.\.venv\Scripts\python.exe -m pytest -q`).
Stop API, then click Check again; expect offline state. Restart and retry.

### shadcn/ui
Starter contains hand-authored shadcn-style Button and Card, Tailwind v4 theme, aliases and registry configuration. Add official components from `apps/web` with `npx shadcn@latest add input label dialog`. Do not reinitialize unnecessarily; review changes and commit lockfile.

### Verification / limitations
Backend tests ran in authoring environment using Python 3.13 and installed dependencies. npm registry DNS unavailable there, so frontend install/build/browser and CLI registry install not verified. No lockfile supplied: generate before pushing (CI uses npm ci). No real auth, DB, AI, payments or Swiggy API yet. Dashboard is public development preview only.
