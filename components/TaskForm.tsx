
"use client";

import { useState, type FormEvent } from "react";
import type { Task } from "../types/task";

type TaskFormData = Pick<
  Task,
  "title" | "description" | "priority" | "dueDate"
>;

type TaskFormProps = {
  onAdd: (data: TaskFormData) => void;
  editingTask: Task | null;
  onUpdate: (id: string, data: TaskFormData) => void;
  onCancel: () => void;
};

const initialForm: TaskFormData = {
  title: "",
  description: "",
  priority: "Medium",
  dueDate: "",
};

export default function TaskForm({
  onAdd,
  editingTask,
  onUpdate,
  onCancel,
}: TaskFormProps) {
  const [form, setForm] = useState<TaskFormData>(
    editingTask
      ? {
          title: editingTask.title,
          description: editingTask.description,
          priority: editingTask.priority,
          dueDate: editingTask.dueDate,
        }
      : initialForm
  );
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();

  if (form.title.trim().length < 3) {
    setError("Task title must contain at least 3 characters.");
    return;
  }

  const data = {
    ...form,
    title: form.title.trim(),
    description: form.description.trim(),
  };

  if (editingTask) {
    onUpdate(editingTask.id, data);
  } else {
    onAdd(data);
  }

  setForm(initialForm);
  setError("");
}

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border rounded-xl p-5 space-y-4"
    >
      <h2 className="text-xl font-bold">
  {editingTask ? "Edit Task" : "Create New Task"}
</h2>

      <div>
        <label htmlFor="title" className="block mb-1 font-medium">
          Task Title
        </label>
        <input
          id="title"
          type="text"
          value={form.title}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              title: e.target.value,
            }))
          }
          placeholder="Enter task title"
          className="w-full border rounded-lg p-3"
        />
      </div>

      <div>
        <label htmlFor="description" className="block mb-1 font-medium">
          Description
        </label>
        <textarea
          id="description"
          value={form.description}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              description: e.target.value,
            }))
          }
          placeholder="Enter task description"
          className="w-full border rounded-lg p-3"
          rows={3}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="priority" className="block mb-1 font-medium">
            Priority
          </label>
          <select
            id="priority"
            value={form.priority}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                priority: e.target.value as Task["priority"],
              }))
            }
            className="w-full border rounded-lg p-3"
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <div>
          <label htmlFor="dueDate" className="block mb-1 font-medium">
            Due Date (Optional)
          </label>
          <input
            id="dueDate"
            type="date"
            value={form.dueDate}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                dueDate: e.target.value,
              }))
            }
            className="w-full border rounded-lg p-3"
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="text-red-600 text-sm">
          {error}
        </p>
      )}

      <button
  type="submit"
  className="w-full bg-blue-600 text-white p-3 rounded-lg"
>
  {editingTask ? "Update Task" : "Add Task"}
</button>

{editingTask && (
  <button
    type="button"
    onClick={onCancel}
    className="w-full bg-gray-200 text-gray-800 p-3 rounded-lg"
  >
    Cancel
  </button>
)}
    </form>
  );
}
