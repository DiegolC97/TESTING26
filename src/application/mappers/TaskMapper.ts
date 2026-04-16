import { Task } from "@domain/entities/Task";
import type { TaskDto } from "../dtos/TaskDto";

export class TaskMapper {
  static toDto(task: Task): TaskDto {
    return {
      id: task.id.toString(),
      title: task.title.toString(),
      completed: task.completed,
      createdAt: task.createdAt.toISOString(),
      updatedAt: task.updatedAt.toISOString(),
    };
  }
}
