import type { TaskDto } from "@application/dtos/TaskDto";
import { container } from "../composition/container";

/**
 * TaskController
 *
 * Thin orchestration layer. Validates input shape, calls use cases,
 * and maps application errors to HTTP status codes. NO business logic.
 */

export interface HttpResult<T> {
  status: number;
  body: T | { error: string };
}

function badRequest(message: string): HttpResult<never> {
  return { status: 400, body: { error: message } };
}

function notFound(message: string): HttpResult<never> {
  return { status: 404, body: { error: message } };
}

function serverError(message: string): HttpResult<never> {
  return { status: 500, body: { error: message } };
}

export class TaskController {
  async list(): Promise<HttpResult<TaskDto[]>> {
    try {
      const tasks = await container.listTasksUseCase.execute();
      return { status: 200, body: tasks };
    } catch (err) {
      return serverError((err as Error).message);
    }
  }

  async create(payload: unknown): Promise<HttpResult<TaskDto>> {
    if (typeof payload !== "object" || payload === null) {
      return badRequest("Request body must be a JSON object.");
    }
    const { title } = payload as { title?: unknown };
    if (typeof title !== "string") {
      return badRequest("Field 'title' is required and must be a string.");
    }

    try {
      const task = await container.createTaskUseCase.execute({ title });
      return { status: 201, body: task };
    } catch (err) {
      return badRequest((err as Error).message);
    }
  }

  async toggle(id: string): Promise<HttpResult<TaskDto>> {
    if (!id) return badRequest("Task id is required.");
    try {
      const task = await container.toggleTaskUseCase.execute({ id });
      return { status: 200, body: task };
    } catch (err) {
      const message = (err as Error).message;
      if ((err as Error).name === "TaskNotFoundError") {
        return notFound(message);
      }
      return badRequest(message);
    }
  }

  async delete(id: string): Promise<HttpResult<{ deleted: true }>> {
    if (!id) return badRequest("Task id is required.");
    try {
      await container.deleteTaskUseCase.execute({ id });
      return { status: 200, body: { deleted: true } };
    } catch (err) {
      if ((err as Error).name === "TaskNotFoundError") {
        return notFound((err as Error).message);
      }
      return serverError((err as Error).message);
    }
  }
}

export const taskController = new TaskController();
