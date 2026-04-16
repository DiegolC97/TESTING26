import { CreateTaskUseCase } from "@application/use-cases/CreateTaskUseCase";
import { DeleteTaskUseCase } from "@application/use-cases/DeleteTaskUseCase";
import { ListTasksUseCase } from "@application/use-cases/ListTasksUseCase";
import { ToggleTaskUseCase } from "@application/use-cases/ToggleTaskUseCase";
import { InMemoryTaskRepository } from "@infrastructure/persistence/InMemoryTaskRepository";

/**
 * Composition Root.
 *
 * The ONLY place where concrete infrastructure classes are wired to
 * application use cases. Lives in the interfaces layer because wiring
 * is a top-level entry-point concern — it's the "main()" of the app.
 *
 * This is the one sanctioned spot where interfaces/ touches infrastructure/;
 * everywhere else in interfaces/ imports use cases from this container.
 */
const taskRepository = new InMemoryTaskRepository();

export const container = {
  createTaskUseCase: new CreateTaskUseCase(taskRepository),
  listTasksUseCase: new ListTasksUseCase(taskRepository),
  toggleTaskUseCase: new ToggleTaskUseCase(taskRepository),
  deleteTaskUseCase: new DeleteTaskUseCase(taskRepository),
} as const;

export type Container = typeof container;
