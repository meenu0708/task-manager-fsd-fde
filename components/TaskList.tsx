
import type { Task } from "../types/task";
import type { FilterType } from "./TaskFilter";
import TaskCard from "./TaskCard";

type TaskListProps = {
  tasks: Task[];
  filter: FilterType;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
};

export default function TaskList({
  tasks,
  filter,
  onToggle,
  onDelete,
  onEdit,
}: TaskListProps) {
  const filteredTasks = tasks.filter(
    (task) => filter === "All" || task.status === filter
  );

  if (filteredTasks.length === 0) {
    return (
      <p className="bg-white rounded-xl p-8 text-center text-gray-500">
        {filter === "All"
          ? "No tasks available"
          : `No ${filter.toLowerCase()} tasks available`}
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {filteredTasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}
