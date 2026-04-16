import type { TaskRepository } from "@domain/repositories/TaskRepository";
import { TaskOrderingService } from "@domain/services/TaskOrderingService";
import type { TaskDto } from "../dtos/TaskDto";
import { TaskMapper } from "../mappers/TaskMapper";

export class ListTasksUseCase {
  constructor(
    private readonly taskRepository: TaskRepository,
    private readonly orderingService: TaskOrderingService = new TaskOrderingService(),
  ) {}

  async execute(): Promise<TaskDto[]> {
    const tasks = await this.taskRepository.findAll();
    const ordered = this.orderingService.sortForDisplay(tasks);
    return ordered.map(TaskMapper.toDto);
  }
}
