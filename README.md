# web

A modern full-stack web app scaffolded with [Next.js](https://nextjs.org) (App Router),
TypeScript, and Tailwind CSS. It ships a small Todo feature whose UI talks to real
API route handlers, so the environment can be validated end to end.

## Getting started

```bash
npm ci        # install dependencies (uses package-lock.json)
npm run dev   # start the dev server at http://localhost:3000
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server (Turbopack) on port 3000. |
| `npm run build` | Create an optimized production build. |
| `npm run start` | Serve the production build. |
| `npm run lint` | Run ESLint (flat config, `eslint-config-next`). |

## API

The Todo data is served by App Router route handlers under `src/app/api/todos`:

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/todos` | List todos. |
| `POST` | `/api/todos` | Create a todo (`{ "title": string }`). |
| `PATCH` | `/api/todos/:id` | Toggle a todo's `done` state. |
| `DELETE` | `/api/todos/:id` | Delete a todo. |

Data is held in an in-memory store (`src/lib/todos.ts`) that persists for the lifetime
of the server process — sufficient for local development and demos.

## Cloud Agent environment

`.cursor/environment.json` configures the Cursor Cloud Agent environment: `npm ci` for
install and a `next-dev` terminal running `npm run dev` on port 3000.
