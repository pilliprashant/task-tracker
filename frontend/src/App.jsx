import { useState } from "react";
import Navbar from "./components/navbar";
import Stats from "./components/stats";
import TaskForm from "./components/taskForm";
import TaskSection from "./components/taskSection";
import { useEffect} from "react";
import API from "./services/taskApi";
function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const fetchTasks = async () => {
  try {
    const res = await API.get("/");
    setTasks(res.data);
  } catch (err) {
    console.log(err);
  }
};
useEffect(() => {
  fetchTasks();
}, []);
const addTask = async (taskData) => {
  try {
    const res = await API.post("/", taskData);

    setTasks((prev) => [res.data, ...prev]);

    setShowForm(false);
  } catch (err) {
    console.log(err);
  }
};
const deleteTask = async (id) => {
  console.log("Deleting:", id);

  try {
    const res = await API.delete(`/${id}`);
    console.log(res.data);

    setTasks((prev) =>
      prev.filter((task) => task._id !== id)
    );
  } catch (err) {
    console.log(err.response?.data);
    console.log(err);
  }
};
const updateTask = async (id, data) => {
  try {
    const res = await API.put(
      `/${id}`,
      data
    );

    setTasks((prev) =>
      prev.map((task) =>
        task._id === id
          ? res.data
          : task
      )
    );

    setEditingTask(null);
    setShowForm(false);
  } catch (err) {
    console.log(err);
  }
};

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar setShowForm={setShowForm} setEditingTask={setEditingTask} />

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        <Stats tasks={tasks} />

        {showForm && (
          <TaskForm setShowForm={setShowForm}
          addTask={addTask} 
          editingTask={editingTask}
          updateTask={updateTask}
          setEditingTask={setEditingTask} />
        )}

        <TaskSection tasks={tasks}
  filter={filter}
  setFilter={setFilter}
  deleteTask={deleteTask}
  setEditingTask={setEditingTask}
  setShowForm={setShowForm} />
      </main>
    </div>
  );
}

export default App;