/**
 * TaskTitle — Value Object.
 * Enforces invariants of a task title (non-empty, max length).
 */
export class TaskTitle {
  public static readonly MAX_LENGTH = 120;
  private readonly value: string;

  constructor(value: string) {
    const trimmed = (value ?? "").trim();
    if (trimmed.length === 0) {
      throw new Error("Task title cannot be empty.");
    }
    if (trimmed.length > TaskTitle.MAX_LENGTH) {
      throw new Error(`Task title cannot exceed ${TaskTitle.MAX_LENGTH} characters.`);
    }
    this.value = trimmed;
  }

  toString(): string {
    return this.value;
  }

  equals(other: TaskTitle): boolean {
    return this.value === other.value;
  }
}
