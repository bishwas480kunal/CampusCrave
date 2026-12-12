# Step 1 architecture
Browser -> same-origin Next.js /api/health -> FastAPI /api/v1/health.
The backend URL stays server-side; direct browser-to-FastAPI CORS is not needed. The proxy is a fixed route, not a generic open proxy. Health is liveness only, not database/AI/provider readiness.
Step 2: Supabase Auth, verified identity, campus memberships, RLS. Never use this public dashboard as a protected production dashboard until then.
Step 3+: MessLens, demand, pools, worker, AI adapters and commerce adapters. No live provider transactions or secrets in this release.
