
export type FilterType = "All" | "Pending" | "Completed";

type TaskFilterProps = {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
};

export default function TaskFilter({
  filter,
  onFilterChange,
}: TaskFilterProps) {
  const filters: FilterType[] = [
    "All",
    "Pending",
    "Completed",
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((item) => (
        <button
          key={item}
          onClick={() => onFilterChange(item)}
          className={`px-4 py-2 rounded-lg font-medium ${
            filter === item
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
