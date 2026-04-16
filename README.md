# TEST2

A production-ready **Next.js + TypeScript + Tailwind CSS** starter built on top of a strict
**Clean Architecture** foundation. Includes an end-to-end example feature (Tasks) that
demonstrates the flow from UI → controller → use case → domain → repository.

---

## Tech Stack

- **Next.js 14** (App Router, Server Actions, Route Handlers)
- **TypeScript** (strict mode, path aliases per layer)
- **Tailwind CSS 3** with a `brand` color palette
- **ESLint** with layer-boundary rules (`no-restricted-imports`)
- **Prettier** + **prettier-plugin-tailwindcss**

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment (optional)

```bash
cp .env.example .env.local
```

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command              | Description                                 |
| -------------------- | ------------------------------------------- |
| `npm run dev`        | Start the Next.js dev server                |
| `npm run build`      | Production build                            |
| `npm run start`      | Run the production build                    |
| `npm run lint`       | Lint with ESLint (enforces layer rules)     |
| `npm run format`     | Format with Prettier                        |
| `npm run type-check` | TypeScript type-check only                  |

---

## Clean Architecture

This project follows Robert C. Martin's Clean Architecture. Dependencies point **inward only**:

```
interfaces ──▶ application ──▶ domain
infrastructure ──▶ application ──▶ domain
```

The `domain/` layer depends on **nothing**. Rules live in `CLAUDE.md` at the root and in each
layer's own `CLAUDE.md`. ESLint (`.eslintrc.json`) and `architecture.json` encode the
dependency rule and fail the build if it's violated.

### The Four Layers

#### `src/domain/` — The heart

Pure business rules. Zero third-party dependencies. Nothing about HTTP, databases, or React lives here.

- **Entities** (`entities/`) — objects with identity and lifecycle (e.g. `Task`). They protect their own invariants.
- **Value Objects** (`value-objects/`) — immutable, equality by value (`TaskId`, `TaskTitle`).
- **Domain Services** (`services/`) — logic that doesn't belong to one entity (`TaskOrderingService`).
- **Repository Interfaces** (`repositories/`) — ports that describe *what* persistence does, never *how*.
- **Errors** (`errors/`) — domain-specific exceptions (`TaskNotFoundError`).

#### `src/application/` — The orchestrator

Knows **what** to do, not **how**. One class per use case, each exposing an `execute(dto)` method.

- **Use Cases** (`use-cases/`) — `CreateTaskUseCase`, `ListTasksUseCase`, `ToggleTaskUseCase`, `DeleteTaskUseCase`.
- **DTOs** (`dtos/`) — contracts for input/output. Use cases never leak domain entities.
- **Mappers** (`mappers/`) — convert domain entities ↔ DTOs.

Use cases receive their dependencies (repositories, services) via constructor injection.

#### `src/infrastructure/` — The implementation

All I/O lives here: databases, HTTP clients, LLM SDKs, message queues. Classes here **implement**
interfaces defined in `domain/` or `application/`.

- **Persistence** (`persistence/`) — `InMemoryTaskRepository` implements `TaskRepository`.
- **Config** (`config/`) — the only place that reads `process.env`.
- **Composition Root** (`composition/container.ts`) — the single location where concrete
  implementations are wired to use cases.

#### `src/interfaces/` — The adapters

Entry points that translate external input (HTTP, CLI, agent tool calls) into use case invocations.
Thin: validate input → call use case → serialize output. **No business logic.**

- **Controllers** (`controllers/`) — `TaskController` maps DTO errors to HTTP status codes.
- **Components** (`components/`) — React server components (`TaskList`, `TaskItem`, `CreateTaskForm`).
- **Actions** (`actions/`) — Next.js Server Actions that forward to the controller.
- **App Router pages & API routes** (`app/`) — `layout.tsx`, `page.tsx`, and `app/api/tasks/...`.

> **Note on `src/app/`**: Next.js only auto-discovers the App Router at `app/` or `src/app/`.
> The directory at `src/app/` is a thin re-export shim — the real implementations live in
> `src/interfaces/app/`. This keeps all source code inside a proper architectural layer.

---

## Example Feature: Tasks

A complete vertical slice showing the layering:

1. **UI** (`src/interfaces/components/CreateTaskForm.tsx`) submits a form.
2. **Server Action** (`src/interfaces/actions/task-actions.ts`) receives `FormData`.
3. **Controller** (`src/interfaces/controllers/TaskController.ts`) validates shape.
4. **Use Case** (`src/application/use-cases/CreateTaskUseCase.ts`) orchestrates.
5. **Domain** (`src/domain/entities/Task.ts`, `TaskTitle`) enforces invariants.
6. **Repository** (`src/infrastructure/persistence/InMemoryTaskRepository.ts`) persists.

A REST API is also exposed:

| Method | Route              | Description         |
| ------ | ------------------ | ------------------- |
| GET    | `/api/tasks`       | List all tasks      |
| POST   | `/api/tasks`       | Create a task       |
| PATCH  | `/api/tasks/[id]`  | Toggle completion   |
| DELETE | `/api/tasks/[id]`  | Delete a task       |

---

## Path Aliases

TypeScript path aliases make layer boundaries obvious in imports:

```ts
import { Task } from "@domain/entities/Task";
import { CreateTaskUseCase } from "@application/use-cases/CreateTaskUseCase";
import { container } from "@infrastructure/composition/container";
import { TaskController } from "@interfaces/controllers/TaskController";
```

ESLint's `no-restricted-imports` rules (see `.eslintrc.json`) enforce the dependency direction:
e.g. anything in `src/domain/**` that imports `@application/*` will fail the lint.

---

## Next Steps

- Replace `InMemoryTaskRepository` with a real DB-backed implementation (Postgres, SQLite, etc.)
  and swap it in at `src/infrastructure/composition/container.ts`. Nothing else changes.
- Add authentication by defining ports in `application/` and implementing adapters in `infrastructure/`.
- Add test suites per layer — domain tests need no mocks; application tests mock only repositories.
