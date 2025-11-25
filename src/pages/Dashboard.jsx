import React, { useState, useEffect } from "react";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [priority, setPriority] = useState("Low");
  const [due, setDue] = useState("");

  const handleAddTask = (e) => {
    e.preventDefault();

    if (!title || !desc || !due) {
      alert("Please fill out all fields");
      return;
    }

    const newTask = {
      id: Date.now(),
      title,
      desc,
      priority,
      due,
      completed: false,
    };

    setTasks([...tasks, newTask]);

    // clear form
    setTitle("");
    setDesc("");
    setPriority("Low");
    setDue("");
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Task Manager</h1>

      {/* Task Form */}
      <form
        onSubmit={handleAddTask}
        className="bg-white p-6 rounded-xl shadow-md w-96"
      >
        <input
          type="text"
          placeholder="Task Title"
          className="w-full p-2 border rounded mb-3"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description"
          className="w-full p-2 border rounded mb-3"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />

        <select
          className="w-full p-2 border rounded mb-3"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <input
          type="date"
          className="w-full p-2 border rounded mb-3"
          value={due}
          onChange={(e) => setDue(e.target.value)}
        />

        <button className="w-full bg-green-600 text-white p-2 rounded">
          Add Task
        </button>
      </form>

      {/* Display Tasks */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">Your Tasks</h2>

        {tasks.length === 0 && (
          <p className="text-gray-500">No tasks added yet.</p>
        )}

        <div className="space-y-4">
          {tasks.map((t) => (
            <div
              key={t.id}
              className="p-4 bg-gray-100 rounded-lg shadow flex justify-between"
            >
              <div>
                <h3 className="text-xl font-bold">{t.title}</h3>
                <p>{t.desc}</p>
                <p className="text-sm">
                  Priority:{" "}
                  <span
                    className={`px-2 py-1 rounded ${
                      t.priority === "High"
                        ? "bg-red-500 text-white"
                        : t.priority === "Medium"
                        ? "bg-yellow-500"
                        : "bg-green-500"
                    }`}
                  >
                    {t.priority}
                  </span>
                </p>
                <p className="text-sm text-gray-700">Due: {t.due}</p>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  className="px-3 py-1 bg-blue-500 text-white rounded"
                  onClick={() => alert("Edit will be added next")}
                >
                  Edit
                </button>

                <button
                  className="px-3 py-1 bg-red-500 text-white rounded"
                  onClick={() =>
                    setTasks(tasks.filter((item) => item.id !== t.id))
                  }
                >
                  Delete
                </button>

                <button
                  className={`px-3 py-1 ${
                    t.completed ? "bg-gray-500" : "bg-green-600"
                  } text-white rounded`}
                  onClick={() =>
                    setTasks(
                      tasks.map((item) =>
                        item.id === t.id
                          ? { ...item, completed: !item.completed }
                          : item
                      )
                    )
                  }
                >
                  {t.completed ? "Mark Pending" : "Mark Complete"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
