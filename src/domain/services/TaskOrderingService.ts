import { Task } from "../entities/Task";

/**
 * TaskOrderingService — Domain Service.
 * Contains logic that doesn't naturally belong to a single entity.
 */
export class TaskOrderingService {
  /** Incomplete tasks first (newest first within each group). */
  sortForDisplay(tasks: Task[]): Task[] {
    return [...tasks].sort((a, b) => {
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }
      return b.createdAt.getTime() - a.createdAt.getTime();
    });
  }
}
