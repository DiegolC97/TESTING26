import type { TaskDto } from "@application/dtos/TaskDto";
import { deleteTaskAction, toggleTaskAction } from "../actions/task-actions";

export function TaskItem({ task }: { task: TaskDto }) {
  return (
    <li className="flex items-center justify-between gap-4 py-3">
      <div className="flex items-center gap-3">
        <form action={toggleTaskAction}>
          <input type="hidden" name="id" value={task.id} />
          <button
            type="submit"
            aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
            className={`flex h-5 w-5 items-center justify-center rounded border transition ${
              task.completed
                ? "border-brand bg-brand text-white"
                : "border-slate-300 bg-white hover:border-brand"
            }`}
          >
            {task.completed ? "✓" : ""}
          </button>
        </form>
        <span
          className={`text-sm ${
            task.completed ? "text-slate-400 line-through" : "text-slate-800"
          }`}
        >
          {task.title}
        </span>
      </div>
      <form action={deleteTaskAction}>
        <input type="hidden" name="id" value={task.id} />
        <button
          type="submit"
          className="text-xs font-medium text-slate-400 transition hover:text-red-500"
        >
          Delete
        </button>
      </form>
    </li>
  );
}
