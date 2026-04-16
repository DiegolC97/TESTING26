import { container } from "../composition/container";
import { TaskList } from "../components/TaskList";
import { CreateTaskForm } from "../components/CreateTaskForm";

// Render at request time so we always show the latest in-memory tasks.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const tasks = await container.listTasksUseCase.execute();

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-16">
      <header className="flex flex-col gap-2">
        <span className="text-sm font-medium uppercase tracking-widest text-brand">TEST2</span>
        <h1 className="text-4xl font-bold tracking-tight">Tasks</h1>
        <p className="text-slate-600">
          A minimal Next.js + TypeScript + Tailwind starter wired on top of Clean Architecture.
          Domain logic lives in <code className="rounded bg-slate-200 px-1">src/domain</code>,
          orchestration in <code className="rounded bg-slate-200 px-1">src/application</code>,
          and this page is a thin adapter in{" "}
          <code className="rounded bg-slate-200 px-1">src/interfaces</code>.
        </p>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Create a task</h2>
        <CreateTaskForm />
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Your tasks</h2>
        <TaskList tasks={tasks} />
      </section>
    </main>
  );
}
