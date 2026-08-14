import { NextResponse } from "next/server";
import { addTodo, listTodos } from "@/lib/todos";

export async function GET() {
  return NextResponse.json({ todos: listTodos() });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const title =
    body && typeof body === "object" && "title" in body
      ? String((body as { title: unknown }).title ?? "")
      : "";

  if (!title.trim()) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  const todo = addTodo(title);
  return NextResponse.json({ todo }, { status: 201 });
}
