import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("All");
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");

  // Add task
  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([
      ...tasks,
      { text: newTask, completed: false, dueDate, priority }
    ]);
    setNewTask("");
    setDueDate("");
    setPriority("Medium");
  };

  // Toggle complete
  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  // Delete task
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  // Start editing
  const startEdit = (index) => {
    setEditIndex(index);
    setEditText(tasks[index].text);
  };

  // Save edited task
  const saveEdit = (index) => {
    const updated = [...tasks];
    updated[index].text = editText;
    setTasks(updated);
    setEditIndex(null);
    setEditText("");
  };

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "Completed") return task.completed;
    if (filter === "Pending") return !task.completed;
    return true;
  });

  // Task counter
  const pendingCount = tasks.filter((t) => !t.completed).length;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-4">
          📝 My To-Do List
        </h1>

        {/* Input Section */}
        <div className="flex flex-col gap-2 mb-4">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Enter a task..."
            className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
          <button
            onClick={addTask}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Add Task
          </button>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 mb-4 justify-center">
          {["All", "Completed", "Pending"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-lg border ${
                filter === f ? "bg-blue-500 text-white" : "bg-gray-100"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Task Counter */}
        <p className="text-center mb-2 text-gray-700">
          Pending Tasks: {pendingCount}
        </p>

        {/* Task List */}
        <ul>
          {filteredTasks.map((task, index) => (
            <li
              key={index}
              onDoubleClick={() => startEdit(index)}
              className={`p-3 mb-2 rounded-lg shadow flex justify-between items-center ${
                task.completed ? "bg-green-200 line-through" : "bg-gray-50"
              } hover:bg-gray-100 transition`}
            >
              {editIndex === index ? (
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onBlur={() => saveEdit(index)}
                  onKeyDown={(e) => e.key === "Enter" && saveEdit(index)}
                  className="flex-1 border rounded p-1"
                  autoFocus
                />
              ) : (
                <div onClick={() => toggleTask(index)} className="flex-1">
                  <p>{task.text}</p>
                  <p className="text-xs text-gray-500">
                    {task.dueDate ? `Due: ${task.dueDate}` : ""} | Priority:{" "}
                    {task.priority}
                  </p>
                </div>
              )}
              <button
                onClick={() => deleteTask(index)}
                className="ml-2 text-red-500 hover:text-red-700"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
