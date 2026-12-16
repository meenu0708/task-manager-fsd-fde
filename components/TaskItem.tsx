
import type { Task } from "../types/task";

type TaskItemProps = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TaskItem({
  task,
  onToggle,
  onDelete,
}: TaskItemProps) {
  return (
    <div className="flex items-center justify-between border rounded-lg p-4 gap-3">
      <span
        className={
          task.completed
            ? "line-through text-gray-500"
            : "text-gray-800"
        }
      >
        {task.title}
      </span>

      <div className="flex gap-2">
        <button
          onClick={() => onToggle(task.id)}
          className="bg-green-600 text-white px-3 py-2 rounded"
        >
          {task.completed ? "Completed" : "Pending"}
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className="bg-red-600 text-white px-3 py-2 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}