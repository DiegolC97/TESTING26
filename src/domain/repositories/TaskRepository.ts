import { Task } from "../entities/Task";
import { TaskId } from "../value-objects/TaskId";

/**
 * TaskRepository — Port (interface) defined by the domain.
 * Infrastructure provides concrete implementations (in-memory, SQL, etc.).
 * The domain describes WHAT, not HOW.
 */
export interface TaskRepository {
  save(task: Task): Promise<void>;
  findById(id: TaskId): Promise<Task | null>;
  findAll(): Promise<Task[]>;
  delete(id: TaskId): Promise<void>;
}
