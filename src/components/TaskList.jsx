import React, { useState } from "react";

const TaskList = ({ tasks, setTasks }) => {
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPriority, setEditPriority] = useState("");
  const [editDueDate, setEditDueDate] = useState("");

  // Toggle Complete / Pending
  const toggleComplete = (id) => {
    const updated = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updated);
  };

  // Delete with confirmation
  const deleteTask = (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks(tasks.filter((task) => task.id !== id));
    }
  };

  // Start editing
  const startEdit = (task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditPriority(task.priority);
    setEditDueDate(task.dueDate);
  };

  // Save edited task
  const saveEdit = (id) => {
    const updated = tasks.map((task) =>
      task.id === id
        ? {
            ...task,
            title: editTitle,
            description: editDescription,
            priority: editPriority,
            dueDate: editDueDate,
          }
        : task
    );
    setTasks(updated);
    setEditingId(null);
  };

  return (
    <div>
      {tasks.length === 0 ? (
        <p className="text-gray-500">No tasks added yet.</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li
              key={task.id}
              className={`bg-gray-100 p-4 mb-2 rounded shadow flex justify-between items-start ${
                task.completed ? "opacity-50 line-through" : ""
              }`}
            >
              <div className="flex-1">
                {editingId === task.id ? (
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full p-2 border rounded"
                    />
                    <textarea
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      className="w-full p-2 border rounded"
                    ></textarea>
                    <select
                      value={editPriority}
                      onChange={(e) => setEditPriority(e.target.value)}
                      className="w-full p-2 border rounded"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                    <input
                      type="date"
                      value={editDueDate}
                      onChange={(e) => setEditDueDate(e.target.value)}
                      className="w-full p-2 border rounded"
                    />
                  </div>
                ) : (
                  <div>
                    <h3 className="font-bold text-lg">{task.title}</h3>
                    <p>{task.description}</p>
                    <p>
                      Priority:{" "}
                      <span
                        className={`font-semibold ${
                          task.priority === "High"
                            ? "text-red-600"
                            : task.priority === "Medium"
                            ? "text-yellow-600"
                            : "text-green-600"
                        }`}
                      >
                        {task.priority}
                      </span>{" "}
                      | Due: {task.dueDate}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-col ml-4 space-y-2">
                {editingId === task.id ? (
                  <button
                    onClick={() => saveEdit(task.id)}
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Save
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => startEdit(task)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => toggleComplete(task.id)}
                      className={`px-3 py-1 rounded ${
                        task.completed
                          ? "bg-gray-600 text-white"
                          : "bg-blue-600 text-white"
                      }`}
                    >
                      {task.completed ? "Mark Pending" : "Mark Complete"}
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskList;
