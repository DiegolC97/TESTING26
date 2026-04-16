/**
 * Base class for all domain errors. Infrastructure/interface layers
 * can translate these into HTTP status codes or other transport concerns.
 */
export class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}

export class TaskNotFoundError extends DomainError {
  constructor(taskId: string) {
    super(`Task with id "${taskId}" was not found.`);
  }
}
