import { TaskNotFoundError } from "@domain/errors/DomainErrors";
import type { TaskRepository } from "@domain/repositories/TaskRepository";
import { TaskId } from "@domain/value-objects/TaskId";
import type { DeleteTaskInput } from "../dtos/TaskDto";

export class DeleteTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(input: DeleteTaskInput): Promise<void> {
    const id = new TaskId(input.id);
    const existing = await this.taskRepository.findById(id);
    if (!existing) {
      throw new TaskNotFoundError(input.id);
    }
    await this.taskRepository.delete(id);
  }
}
