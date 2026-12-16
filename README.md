# codeWalk-admin

The admin dashboard where organizations manage their codeWalk users.

Built with React + Vite, installed and run with [Bun](https://bun.sh) (version pinned in `package.json`).

## Setup

```bash
bun install
```

## Commands

| Command             | What it does                  |
| ------------------- | ----------------------------- |
| `bun run dev`       | Starts the dashboard locally  |
| `bun run build`     | Production build into `dist/` |
| `bun run test`      | Runs the tests (Vitest)       |
| `bun run lint`      | Lint and format check (Biome) |
| `bun run lint:fix`  | Fixes what Biome can fix      |
| `bun run typecheck` | TypeScript check              |

A pre-commit hook (Husky) runs Biome on staged files, fixes what it can and stages the fixes. It stops the commit only for problems that need a person.

## API client

`src/api.ts` is a typed client for the backend, made with `openapi-fetch`. Its types come from the API contract, `codewalk-api`, installed from a backend tag:

```json
"codewalk-api": "github:sudarshan233/codeWalk-backend#api-v1.0.0"
```

If the contract changes shape (a path or field renamed or removed), `bun run typecheck` fails.

```ts
import { api } from "./api";
const { data, error } = await api.GET("/health"); // data.status is "ok" | "unavailable"
```

Set the backend address in `VITE_API_URL`, for example in a `.env.local` file: `VITE_API_URL=http://localhost:8080`.

Renovate opens a pull request when a newer `api-v*` tag appears.
