/**
 * TaskId — Value Object.
 * Immutable identifier for a Task. Equality is defined by value.
 */
export class TaskId {
  private readonly value: string;

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error("TaskId cannot be empty.");
    }
    this.value = value;
  }

  static generate(): TaskId {
    // Simple random id generator — no external deps to respect domain purity.
    const random = Math.random().toString(36).slice(2, 10);
    const time = Date.now().toString(36);
    return new TaskId(`tsk_${time}_${random}`);
  }

  toString(): string {
    return this.value;
  }

  equals(other: TaskId): boolean {
    return this.value === other.value;
  }
}
