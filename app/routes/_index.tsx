import { json, redirect } from "@remix-run/node";
import { Form, useActionData, useLoaderData, useNavigation, useSearchParams } from "@remix-run/react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import TodoItem from "~/components/TodoItem";
import { getTodos, addTodo, deleteTodo, updateTodo, getTodoById } from "~/utils/api";

type Todo = {
  id: string;
  title: string;
  completed: boolean;
};

export const loader = async () => {
  const data = await getTodos();
  const todos: Todo[] = data.data.map((item: any) => ({
    id: item.id,
    title: item.title,
    completed: item.completed
  }));
  return json(todos);
};

export const action = async ({ request }: { request: Request }) => {
  const formData = await request.formData();
  const intent = formData.get("intent");
  const id = formData.get("id")?.toString();
  const title = formData.get("title")?.toString();

  if (intent === "add") {
    if (!title?.trim()) {
      return json({ error: "Title cannot be empty." }, { status: 400 });
    }

    const existingTodos = (await getTodos()).data;
    const duplicate = existingTodos.find(
      (todo: any) =>
        todo.title.trim().toLowerCase() === title.trim().toLowerCase()
    );

    if (duplicate) {
      return json({ error: "Todo title already exists." }, { status: 400 });
    }

    await addTodo({ title, completed: false });
    return redirect("/?toast=Todo added");
  }

  if (intent === "edit" && id && title) {
    if (!title.trim()) {
      return json({ error: "Title cannot be empty." }, { status: 400 });
    }

    const existingTodos = (await getTodos()).data;
    const duplicate = existingTodos.find(
      (todo: any) =>
        todo.id !== id &&
        todo.title.trim().toLowerCase() === title.trim().toLowerCase()
    );

    if (duplicate) {
      return json({ error: "Edited title already exists." }, { status: 400 });
    }

    await updateTodo(id, { title });
    return redirect("/?toast=Todo updated");
  }

  if (intent === "toggle" && id) {
    const todo = (await getTodoById(id)).data;
    await updateTodo(id, { completed: !todo.completed });
    return redirect("/?toast=Todo status updated");
  }

  if (intent === "delete" && id) {
    await deleteTodo(id);
    return redirect("/?toast=Todo deleted");
  }

  return redirect("/");
};

export default function Index() {
  const todos = useLoaderData<typeof loader>();
  const navigation = useNavigation();
  const actionData = useActionData<typeof action>();
  const [title, setTitle] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    if (navigation.state === "idle") {
      setTitle("");
    }
  }, [navigation.state]);

  useEffect(() => {
    const toastMessage = searchParams.get("toast");

    if (toastMessage) {
      const toastOptions = {
        duration: 3000,
        style: {} as React.CSSProperties,
        icon: ""
      };

      switch (toastMessage) {
        case "Todo added":
          toastOptions.icon = "😍";
          toastOptions.style = { backgroundColor: "#ecfdf5", color: "#064e3b" };
          break;
        case "Todo updated":
          toastOptions.icon = "✏️";
          toastOptions.style = { backgroundColor: "#fef3c7", color: "#92400e" };
          break;
        case "Todo deleted":
          toastOptions.icon = "❌";
          toastOptions.style = { backgroundColor: "#fee2e2", color: "#991b1b" };
          break;
        case "Todo status updated":
          toastOptions.icon = "✅";
          toastOptions.style = { backgroundColor: "#dbeafe", color: "#1e40af" };
          break;
        default:
          toastOptions.icon = "ℹ️";
          toastOptions.style = { backgroundColor: "#ecfdf5", color: "#064e3b" };
          break;
      }

      toast.success(toastMessage, toastOptions);
      searchParams.delete("toast");
      setSearchParams(searchParams, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    if (actionData?.error) {
      toast.error(actionData.error, {
        icon: "⚠️",
        duration: 3000,
        style: { backgroundColor: "#fef2f2", color: "#991b1b" }
      });
    }
  }, [actionData]);

  return (
    <div className="max-w-xl mx-auto bg-white shadow-lg rounded-lg p-6">
      <h1 className="text-3xl font-bold mb-4 text-center">📝 Remix Todo App</h1>

      <Form method="post" className="flex gap-2 mb-6">
        <input
          type="text"
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 p-3 rounded border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all"
          placeholder="What needs to be done?"
        />
        <button
          type="submit"
          name="intent"
          value="add"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          Add
        </button>
      </Form>

      <ul className="space-y-3 max-h-[650px] overflow-y-auto pr-2">
        {todos.map((todo) => (
          <TodoItem key={todo.id} {...todo} />
        ))}
      </ul>
    </div>
  );
}
