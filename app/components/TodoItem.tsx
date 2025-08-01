import { Form, useNavigation } from "@remix-run/react";
import { Trash2, Pencil, Check, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";

type Props = {
  id: string;
  title: string;
  completed: boolean;
};

export default function TodoItem({ id, title, completed }: Props) {
  const navigation = useNavigation();
  const isSubmitting = navigation.state !== "idle";

  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(title);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  return (
    <li className="flex justify-between items-center bg-gray-50 hover:bg-gray-100 transition p-4 rounded border">
      {editing ? (
        <Form method="post" className="flex items-center gap-3 flex-1">
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="intent" value="edit" />
          <input
            ref={inputRef}
            type="text"
            name="title"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="flex-1 p-2 border rounded"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="text-green-500 hover:text-green-700"
            title="Save"
          >
            <Check size={20} />
          </button>
          <button
            type="button"
            onClick={() => {
              setEditing(false);
              setEditTitle(title);
            }}
            className="text-gray-400 hover:text-gray-600"
            title="Cancel"
          >
            <X size={20} />
          </button>
        </Form>
      ) : (
        <>
          <Form method="post" className="flex items-center gap-3 flex-1">
            <input type="hidden" name="id" value={id} />
            <button
              type="submit"
              name="intent"
              value="toggle"
              className="text-xl focus:outline-none"
              title="Toggle complete"
            >
              {completed ? "✅" : "⬜"}
            </button>
            <span
              className={`text-lg ${completed ? "line-through text-gray-400" : "text-gray-800"
                }`}
            >
              {title}
            </span>
          </Form>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setEditing(true)}
              className="text-blue-500 hover:text-blue-700"
              title="Edit"
            >
              <Pencil size={20} />
            </button>

            <Form method="post">
              <input type="hidden" name="id" value={id} />
              <button
                type="submit"
                name="intent"
                value="delete"
                className="text-red-500 hover:text-red-700 transition"
                aria-label="Delete todo"
              >
                <Trash2 size={20} />
              </button>
            </Form>
          </div>
        </>
      )}
    </li>
  );
}
