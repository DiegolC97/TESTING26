import { TaskId } from "../value-objects/TaskId";
import { TaskTitle } from "../value-objects/TaskTitle";

/**
 * Task — Domain Entity.
 * Protects its own invariants. Business rules live here, not in controllers.
 */
export class Task {
  private constructor(
    public readonly id: TaskId,
    private _title: TaskTitle,
    private _completed: boolean,
    public readonly createdAt: Date,
    private _updatedAt: Date,
  ) {}

  /** Factory for creating a brand-new Task. */
  static create(title: TaskTitle): Task {
    const now = new Date();
    return new Task(TaskId.generate(), title, false, now, now);
  }

  /** Factory for rehydrating a Task from persistence. */
  static rehydrate(params: {
    id: TaskId;
    title: TaskTitle;
    completed: boolean;
    createdAt: Date;
    updatedAt: Date;
  }): Task {
    return new Task(
      params.id,
      params.title,
      params.completed,
      params.createdAt,
      params.updatedAt,
    );
  }

  get title(): TaskTitle {
    return this._title;
  }

  get completed(): boolean {
    return this._completed;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  rename(newTitle: TaskTitle): void {
    if (this._title.equals(newTitle)) return;
    this._title = newTitle;
    this._updatedAt = new Date();
  }

  markCompleted(): void {
    if (this._completed) {
      throw new Error("Task is already completed.");
    }
    this._completed = true;
    this._updatedAt = new Date();
  }

  markIncomplete(): void {
    if (!this._completed) {
      throw new Error("Task is already incomplete.");
    }
    this._completed = false;
    this._updatedAt = new Date();
  }
}
