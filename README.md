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

The typed API client is added once the backend publishes its first contract tag, `api-v1.0.0`. It is installed from that tag:

```bash
bun add github:sudarshan233/codeWalk-backend#api-v1.0.0
```

Renovate opens a pull request when a newer `api-v*` tag appears.
