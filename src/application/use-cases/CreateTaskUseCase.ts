import { Task } from "@domain/entities/Task";
import type { TaskRepository } from "@domain/repositories/TaskRepository";
import { TaskTitle } from "@domain/value-objects/TaskTitle";
import type { CreateTaskInput, TaskDto } from "../dtos/TaskDto";
import { TaskMapper } from "../mappers/TaskMapper";

/**
 * CreateTaskUseCase
 *
 * Orchestrates the creation of a Task.
 * Receives its dependencies via constructor (Dependency Inversion).
 */
export class CreateTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(input: CreateTaskInput): Promise<TaskDto> {
    const title = new TaskTitle(input.title);
    const task = Task.create(title);
    await this.taskRepository.save(task);
    return TaskMapper.toDto(task);
  }
}
