export type Todo = {
  id: string;
  title: string;
  done: boolean;
  createdAt: number;
};

// In-memory store. Persists for the lifetime of the server process, which is
// sufficient for local development and demonstrating the end-to-end flow.
const globalForTodos = globalThis as unknown as {
  __todos?: Todo[];
};

const store: Todo[] = (globalForTodos.__todos ??= [
  { id: "seed-1", title: "Read the project README", done: true, createdAt: Date.now() - 20000 },
  { id: "seed-2", title: "Run the dev server", done: false, createdAt: Date.now() - 10000 },
]);

export function listTodos(): Todo[] {
  return [...store].sort((a, b) => a.createdAt - b.createdAt);
}

export function addTodo(title: string): Todo {
  const todo: Todo = {
    id: `todo-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title: title.trim(),
    done: false,
    createdAt: Date.now(),
  };
  store.push(todo);
  return todo;
}

export function toggleTodo(id: string): Todo | undefined {
  const todo = store.find((t) => t.id === id);
  if (todo) {
    todo.done = !todo.done;
  }
  return todo;
}

export function removeTodo(id: string): boolean {
  const index = store.findIndex((t) => t.id === id);
  if (index === -1) {
    return false;
  }
  store.splice(index, 1);
  return true;
}
