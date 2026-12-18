
import type { Task } from "../types/task";

type TaskStatsProps = {
  tasks: Task[];
};

export default function TaskStats({ tasks }: TaskStatsProps) {
  const total = tasks.length;

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pending = total - completed;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <div className="bg-blue-100 rounded-xl p-4 text-center">
        <p className="text-sm">Total Tasks</p>
        <p className="text-2xl font-bold text-blue-700">
          {total}
        </p>
      </div>

      <div className="bg-green-100 rounded-xl p-4 text-center">
        <p className="text-sm">Completed</p>
        <p className="text-2xl font-bold text-green-700">
          {completed}
        </p>
      </div>

      <div className="bg-orange-100 rounded-xl p-4 text-center">
        <p className="text-sm">Pending</p>
        <p className="text-2xl font-bold text-orange-700">
          {pending}
        </p>
      </div>
    </div>
  );
}
