import type { TaskDto } from "@application/dtos/TaskDto";
import { TaskItem } from "./TaskItem";

export function TaskList({ tasks }: { tasks: TaskDto[] }) {
  if (tasks.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-slate-500">
        No tasks yet. Create your first one above.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-slate-200">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}
