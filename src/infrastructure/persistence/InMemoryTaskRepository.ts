import { Task } from "@domain/entities/Task";
import type { TaskRepository } from "@domain/repositories/TaskRepository";
import { TaskId } from "@domain/value-objects/TaskId";

/**
 * InMemoryTaskRepository
 *
 * Concrete implementation of the TaskRepository port.
 * Uses a module-level Map so data survives across requests during a dev session.
 * Replace with a real DB-backed implementation in production.
 */
const store = new Map<string, Task>();

export class InMemoryTaskRepository implements TaskRepository {
  async save(task: Task): Promise<void> {
    store.set(task.id.toString(), task);
  }

  async findById(id: TaskId): Promise<Task | null> {
    return store.get(id.toString()) ?? null;
  }

  async findAll(): Promise<Task[]> {
    return Array.from(store.values());
  }

  async delete(id: TaskId): Promise<void> {
    store.delete(id.toString());
  }
}
