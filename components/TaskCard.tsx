
import type { Task } from "../types/task";

type TaskCardProps = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
};

export default function TaskCard({
  task,
  onToggle,
  onDelete,
  onEdit,
}: TaskCardProps) {
  return (
    <div className="bg-white border rounded-xl p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3
          className={`text-lg font-semibold ${
            task.status === "Completed"
              ? "line-through text-gray-500"
              : "text-gray-900"
          }`}
        >
          {task.title}
        </h3>

        <span
          className={`px-3 py-1 rounded-full text-sm ${
            task.priority === "High"
              ? "bg-red-100 text-red-700"
              : task.priority === "Medium"
              ? "bg-orange-100 text-orange-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {task.priority} Priority
        </span>
      </div>

      <p className="text-gray-600">
        {task.description || "No description"}
      </p>

      {task.dueDate && (
        <p className="text-sm text-gray-500">
          Due Date: {task.dueDate}
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onToggle(task.id)}
          className={`px-4 py-2 rounded-lg text-white ${
            task.status === "Completed"
              ? "bg-green-600"
              : "bg-orange-500"
          }`}
        >
          {task.status}
        </button>

        <button
        onClick={() => onEdit(task)}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
        Edit
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className="bg-red-600 text-white px-4 py-2 rounded-lg"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
