/**
 * Application-level DTOs.
 * These are the contracts exposed to interfaces/ — never return raw domain entities.
 */

export interface TaskDto {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
}

export interface CreateTaskInput {
  title: string;
}

export interface ToggleTaskInput {
  id: string;
}

export interface DeleteTaskInput {
  id: string;
}
