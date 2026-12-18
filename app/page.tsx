
"use client";

import { useState } from "react";
import type { Task } from "../types/task";
import TaskForm from "../components/TaskForm";
import TaskStats from "../components/TaskStats";
import TaskList from "../components/TaskList";
import TaskFilter, {
  type FilterType,
} from "../components/TaskFilter";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const [editingTask, setEditingTask] =
    useState<Task | null>(null);

  const [filter, setFilter] =
    useState<FilterType>("All");

  function addTask(
    data: Pick<Task, "title" | "description" | "priority" | "dueDate">
  ) {
    const newTask: Task = {
      ...data,
      id: crypto.randomUUID(),
      status: "Pending",
    };

    setTasks((prev) => [...prev, newTask]);
  }

  function updateTask(
    id: string,
    data: Pick<Task, "title" | "description" | "priority" | "dueDate">
  ) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, ...data } : task
      )
    );

    setEditingTask(null);
  }

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              status:
                task.status === "Pending"
                  ? "Completed"
                  : "Pending",
            }
          : task
      )
    );
  }

  function deleteTask(id: string) {
    setTasks((prev) =>
      prev.filter((task) => task.id !== id)
    );

    if (editingTask?.id === id) {
      setEditingTask(null);
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 p-4 sm:p-8 text-gray-900">
      <div className="max-w-5xl mx-auto space-y-6">

        <header>
          <h1 className="text-2xl sm:text-3xl font-bold">
            Smart Task Manager
          </h1>

          <p className="text-gray-500 mt-2">
            Manage and track daily employee activities
          </p>
        </header>

        <TaskStats tasks={tasks} />

        <TaskForm
          key={editingTask?.id ?? "new"}
          onAdd={addTask}
          editingTask={editingTask}
          onUpdate={updateTask}
          onCancel={() => setEditingTask(null)}
        />

        <section className="space-y-4">
          <h2 className="text-xl font-bold">
            Task List
          </h2>

          <TaskFilter
            filter={filter}
            onFilterChange={setFilter}
          />

          <TaskList
            tasks={tasks}
            filter={filter}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={setEditingTask}
          />
        </section>

      </div>
    </main>
  );
}
