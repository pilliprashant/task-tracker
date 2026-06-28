function Navbar({ setShowForm,setEditingTask }) {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-indigo-600">
            Task Tracker
          </h1>
          <p className="text-gray-500">
            Manage your work efficiently
          </p>
        </div>

        <button
          onClick={() => {
            setEditingTask(null);
            setShowForm(true)}}
          className="bg-indigo-600 text-white px-6 py-3 rounded-2xl"
        >
          + New Task
        </button>
      </div>
    </nav>
  );
}

export default Navbar;