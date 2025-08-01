export const API_BASE_URL = "http://localhost:8055";

export const getTodos = () =>
  fetch(`${API_BASE_URL}/items/todos`).then(res => res.json());

export const addTodo = (todo: { title: string; completed: boolean }) =>
  fetch(`${API_BASE_URL}/items/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(todo)
  });

export const updateTodo = (id: string, data: Partial<{ title: string; completed: boolean }>) =>
  fetch(`${API_BASE_URL}/items/todos/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

export const deleteTodo = (id: string) =>
  fetch(`${API_BASE_URL}/items/todos/${id}`, {
    method: "DELETE"
  });

export const getTodoById = (id: string) =>
  fetch(`${API_BASE_URL}/items/todos/${id}`).then(res => res.json());
