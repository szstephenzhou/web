"use client";

import { useEffect, useState } from "react";

type Todo = {
  id: string;
  title: string;
  done: boolean;
  createdAt: number;
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function refresh() {
    const res = await fetch("/api/todos");
    const data = await res.json();
    setTodos(data.todos ?? []);
  }

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/todos");
        const data = await res.json();
        if (active) {
          setTodos(data.todos ?? []);
        }
      } catch (err) {
        if (active) {
          setError(String(err));
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    const value = title.trim();
    if (!value) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: value }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? `Request failed (${res.status})`);
      }
      setTitle("");
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggle(id: string) {
    await fetch(`/api/todos/${id}`, { method: "PATCH" });
    await refresh();
  }

  async function handleRemove(id: string) {
    await fetch(`/api/todos/${id}`, { method: "DELETE" });
    await refresh();
  }

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col gap-8 px-6 py-16">
      <header className="flex flex-col gap-2">
        <span className="text-sm font-medium uppercase tracking-widest text-indigo-400">
          Cloud Agent demo
        </span>
        <h1 className="text-4xl font-bold tracking-tight">Todo</h1>
        <p className="text-slate-400">
          A full-stack Next.js app. The list below is fetched from an API route and
          updated with real HTTP requests.
        </p>
      </header>

      <form onSubmit={handleAdd} className="flex gap-3">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a new task…"
          aria-label="New task title"
          className="flex-1 rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-base outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
        />
        <button
          type="submit"
          disabled={submitting || !title.trim()}
          className="rounded-xl bg-indigo-500 px-5 py-3 font-semibold text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {submitting ? "Adding…" : "Add"}
        </button>
      </form>

      {error && (
        <p role="alert" className="rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </p>
      )}

      <section className="flex flex-col gap-3">
        {loading ? (
          <p className="text-slate-500">Loading…</p>
        ) : todos.length === 0 ? (
          <p className="text-slate-500">No tasks yet. Add your first one above.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3"
              >
                <button
                  onClick={() => handleToggle(todo.id)}
                  aria-label={todo.done ? "Mark as not done" : "Mark as done"}
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${
                    todo.done
                      ? "border-indigo-500 bg-indigo-500 text-white"
                      : "border-slate-600 hover:border-indigo-400"
                  }`}
                >
                  {todo.done ? "✓" : ""}
                </button>
                <span
                  className={`flex-1 ${
                    todo.done ? "text-slate-500 line-through" : "text-slate-100"
                  }`}
                >
                  {todo.title}
                </span>
                <button
                  onClick={() => handleRemove(todo.id)}
                  aria-label="Delete task"
                  className="rounded-lg px-2 py-1 text-slate-500 transition hover:bg-slate-800 hover:text-red-300"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <footer className="mt-auto text-sm text-slate-500">
        {remaining} task{remaining === 1 ? "" : "s"} remaining
      </footer>
    </main>
  );
}
