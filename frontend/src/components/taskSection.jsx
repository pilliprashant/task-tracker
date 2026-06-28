import TaskList from "./TaskList";
function TaskSection({ tasks, filter, setFilter,deleteTask,setEditingTask,setShowForm}) {
  const filteredTasks =
    filter === "All"
      ? tasks
      : tasks.filter(
          (task) => task.status === filter
        );

  return (
    <>
    
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">
          Your Tasks ({filteredTasks.length})
        </h1>

        <div className="flex gap-3 bg-white p-2 rounded-2xl shadow-sm">
  <button
    type="button"
    onClick={() => setFilter("All")}
    className={`px-5 py-2 rounded-xl transition ${
      filter === "All"
        ? "bg-indigo-600 text-white"
        : "text-gray-700 hover:bg-gray-100"
    }`}
  >
    All
  </button>

  <button
    type="button"
    onClick={() => setFilter("Pending")}
    className={`px-5 py-2 rounded-xl transition ${
      filter === "Pending"
        ? "bg-indigo-600 text-white"
        : "text-gray-700 hover:bg-gray-100"
    }`}
  >
    Pending
  </button>

  <button
    type="button"
    onClick={() => setFilter("Completed")}
    className={`px-5 py-2 rounded-xl transition ${
      filter === "Completed"
        ? "bg-indigo-600 text-white"
        : "text-gray-700 hover:bg-gray-100"
    }`}
  >
    Completed
  </button>
</div>
      </div>

      <TaskList tasks={filteredTasks} deleteTask={deleteTask} setShowForm={setShowForm} setEditingTask={setEditingTask}/>
    </>
  );
}

export default TaskSection;