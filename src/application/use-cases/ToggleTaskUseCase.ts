import { TaskNotFoundError } from "@domain/errors/DomainErrors";
import type { TaskRepository } from "@domain/repositories/TaskRepository";
import { TaskId } from "@domain/value-objects/TaskId";
import type { TaskDto, ToggleTaskInput } from "../dtos/TaskDto";
import { TaskMapper } from "../mappers/TaskMapper";

export class ToggleTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(input: ToggleTaskInput): Promise<TaskDto> {
    const id = new TaskId(input.id);
    const task = await this.taskRepository.findById(id);
    if (!task) {
      throw new TaskNotFoundError(input.id);
    }

    if (task.completed) {
      task.markIncomplete();
    } else {
      task.markCompleted();
    }

    await this.taskRepository.save(task);
    return TaskMapper.toDto(task);
  }
}
