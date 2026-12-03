type TaskCardProps = {
  id: string;
  title: string;
  description: string;
  deleteTask: (id: string) => void;
};

export default function TaskCard({
  id,
  title,
  description,
  deleteTask,
}: TaskCardProps) {
  return (
    <div className="border rounded-lg p-4">
      <h2 className="text-xl font-semibold">{title}</h2>

      <p className="text-gray-600">{description}</p>

      <button
        onClick={() => deleteTask(id)}
        className="mt-4 bg-red-600 text-white px-4 py-2 rounded"
      >
        Delete
      </button>
    </div>
  );
}