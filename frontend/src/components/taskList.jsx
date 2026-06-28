import TaskCard from "./taskCard";

function TaskList({ tasks ,deleteTask, setEditingTask, setShowForm}) {
  if (tasks.length === 0) {
  return (
    <div className="bg-white p-10 rounded-3xl text-center text-gray-500">
      No tasks found.
    </div>
  );
}else {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
      {tasks.map((task) => (
        <TaskCard key={task._id} task={task} deleteTask={deleteTask}  setShowForm={setShowForm} setEditingTask={setEditingTask} />
      ))}
    </div>
  );
}
}

export default TaskList;