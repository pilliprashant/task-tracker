function TaskCard({
  task,
  deleteTask,
  setEditingTask,
  setShowForm,
}) {
  return (
    <div
      className={`bg-white rounded-3xl p-6 shadow-sm border-t-4 relative z-10 ${
        task.status === "Completed"
          ? "border-green-500"
          : "border-yellow-500"
      }`}
    >
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          {task.title}
        </h1>

        <span
          className={`px-4 py-2 rounded-full text-sm ${
            task.status === "Completed"
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {task.status}
        </span>
      </div>

      <p className="text-gray-500 mt-4">
        {task.description}
      </p>

      <div className="flex gap-3 mt-8 relative z-20">
        <button
          type="button"
          onClick={() => {
            setEditingTask(task);
            setShowForm(true);
          }}
          className="flex-1 border px-4 py-2 rounded-xl hover:bg-gray-100 transition"
        >
          Edit
        </button>

        <button
          type="button"
          onClick={() => {
  if (window.confirm("Delete this task?")) {
    deleteTask(task._id);
  }
}}
          className="flex-1 border px-4 py-2 rounded-xl hover:bg-red-50 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;