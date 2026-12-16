
"use client";

import { useState } from "react";
import type { Task } from "../types/task";
import TaskItem from "../components/TaskItem";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "task-1",
      title: "Employee onboarding",
      completed: true,
    },
    {
      id: "task-2",
      title: "Prepare weekly report",
      completed: false,
    },
    {
      id: "task-3",
      title: "Attend team meeting",
      completed: false,
    },
  ]);

  const [newTask, setNewTask] = useState("");
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
  (task) => task.completed
).length;

const pendingTasks = totalTasks - completedTasks;
  function addTask() {
    if (!newTask.trim()) return;

    const task: Task = {
      id: crypto.randomUUID(),
      title: newTask.trim(),
      completed: false,
    };

    setTasks((previous) => [...previous, task]);
    setNewTask("");
  }

  function toggleTask(id: string) {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function deleteTask(id: string) {
    setTasks((previous) =>
      previous.filter((task) => task.id !== id)
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6 text-gray-900">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-6">

        <h1 className="text-3xl font-bold mb-2">
          Employee Task Manager
        </h1>

        <p className="text-gray-500 mb-6">
          Manage and track employee tasks
        </p>

<div className="grid grid-cols-3 gap-3 mb-6">
  <div className="bg-blue-100 p-4 rounded-lg text-center">
    <p className="text-sm">Total Tasks</p>
    <p className="text-2xl font-bold text-blue-700">
      {totalTasks}
    </p>
  </div>

  <div className="bg-green-100 p-4 rounded-lg text-center">
    <p className="text-sm">Completed</p>
    <p className="text-2xl font-bold text-green-700">
      {completedTasks}
    </p>
  </div>

  <div className="bg-orange-100 p-4 rounded-lg text-center">
    <p className="text-sm">Pending</p>
    <p className="text-2xl font-bold text-orange-700">
      {pendingTasks}
    </p>
  </div>
</div>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Enter a new task"
            className="border rounded-lg p-3 flex-1 min-w-0"
          />


<button
  onClick={addTask}
  disabled={!newTask.trim()}
  className="bg-blue-600 text-white px-4 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
>
  Add Task
</button>

        </div>


<div className="space-y-3">
  {tasks.length === 0 ? (
    <p className="text-center text-gray-500 py-8">
      No tasks available
    </p>
  ) : (
    tasks.map((task) => (
      <TaskItem
        key={task.id}
        task={task}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />
    ))
  )}
</div>


      </div>
    </main>
  );
}
