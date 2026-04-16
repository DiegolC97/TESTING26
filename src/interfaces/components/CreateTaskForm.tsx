import { createTaskAction } from "../actions/task-actions";

export function CreateTaskForm() {
  return (
    <form action={createTaskAction} className="flex gap-2">
      <input
        type="text"
        name="title"
        required
        maxLength={120}
        placeholder="e.g. Write project README"
        className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
      />
      <button
        type="submit"
        className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-brand-dark"
      >
        Add
      </button>
    </form>
  );
}
