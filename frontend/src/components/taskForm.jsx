import { useState } from "react";

function TaskForm({ setShowForm, addTask ,updateTask, editingTask,setEditingTask}) {
  const [title, setTitle] = useState(editingTask?.title || "");

const [description, setDescription] =
  useState(editingTask?.description || "");

const [status, setStatus] = useState(editingTask?.status || "Pending");
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Title is required");
      return;
    }

    if (editingTask) {
  updateTask(editingTask._id, {
    title,
    description,
    status,
  });
} else {
  addTask({
    title,
    description,
    status,
  });
}
    setTitle("");
    setDescription("");
    setStatus("Pending");
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm">
      <h1 className="text-3xl font-bold mb-8">
  {editingTask ? "Edit Task" : "Create New Task"}
</h1>

      <form onSubmit={handleSubmit}>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <label className="font-semibold">
              Title
            </label>

            <input
              type="text"
              placeholder="What needs to be done?"
              className="w-full border p-4 rounded-xl mt-2"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
            />

            <label className="font-semibold block mt-6">
              Status
            </label>

            <select
              className="w-full border p-4 rounded-xl mt-2"
              value={status}
              onChange={(e) =>
                setStatus(e.target.value)
              }
            >
              <option value="Pending">
                Pending
              </option>
              <option value="Completed">
                Completed
              </option>
            </select>
          </div>

          <div>
            <label className="font-semibold">
              Description
            </label>

            <textarea
              rows={7}
              placeholder="Add details about this task..."
              className="w-full border p-4 rounded-xl mt-2"
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
            />
          </div>
        </div>

        <div className="flex justify-end gap-4 mt-8">
          <button
  type="button"
  onClick={() => {
    setEditingTask(null);
    setShowForm(false);
  }}
  className="border px-6 py-3 rounded-xl"
>
  Cancel
</button>
          <button
  type="submit"
  className="bg-indigo-600 text-white px-6 py-3 rounded-xl"
>
  {editingTask ? "Update Task" : "Add Task"}
</button>
        </div>
      </form>
    </div>
  );
}

export default TaskForm;