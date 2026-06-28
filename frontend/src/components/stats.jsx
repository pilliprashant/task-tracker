function Stats({ tasks }) {
  const total = tasks.length;

  const completed = tasks.filter(
    (t) => t.status === "Completed"
  ).length;

  const pending = total - completed;

  const percentage =
    total === 0
      ? 0
      : Math.round((completed / total) * 100);

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-white p-6 rounded-3xl shadow-sm">
        <h1 className="text-4xl font-bold">
          {total}
        </h1>
        <p className="text-gray-500 mt-2">
          Total Tasks
        </p>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-sm">
        <h1 className="text-4xl font-bold text-green-600">
          {completed}
        </h1>
        <p className="text-gray-500 mt-2">
          Completed
        </p>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-sm">
        <h1 className="text-4xl font-bold text-yellow-600">
          {pending}
        </h1>
        <p className="text-gray-500 mt-2">
          Pending
        </p>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-sm">
        <h1 className="text-4xl font-bold text-indigo-600">
          {percentage}%
        </h1>
        <p className="text-gray-500 mt-2">
          Completion Rate
        </p>
      </div>
    </div>
  );
}

export default Stats;