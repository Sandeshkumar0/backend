# Backend starter

A minimal Node.js HTTP service for the Chai aur Code learning scaffold. The previous source files were empty. No database, authentication, or external APIs are implemented.

Requires Node.js 22+ and npm. Run `npm install`, `npm start`, and open http://localhost:5000/api/health. Run `npm test` for the isolated HTTP smoke test. No dependencies or secrets are required. Optional `PORT` (default 5000) is an integer from 1 to 65535, e.g. `PORT=5001 npm start`.

| Request | Status | JSON |
|---|---|---|
| `GET /api/health` | 200 | `{ "status": "ok", "service": "backend-starter" }` |
| Other paths/methods | 404 | `{ "error": "Route not found" }` |

The process rejects invalid ports and reports startup failure without printing stack traces, credentials, or connection strings. Check port availability if startup fails. The health endpoint reports this process only; it does not claim database/provider readiness.
