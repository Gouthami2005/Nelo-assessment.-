// src/pages/TaskDashboard.jsx
import React, { useState, useMemo, useEffect } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { logout } from "../utils/auth";
import { useNavigate } from "react-router-dom";
import useDebounce from "../utils/useDebounce";

const TaskDashboard = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);

  const [filter, setFilter] = useState("All"); // All, Completed, Pending, Low, Medium, High
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300); // 300ms debounce

  // Logout handler
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // Add task
  const addTask = (task) => {
    setTasks([task, ...tasks]);
  };

  // Filter & Search
  const filteredTasks = useMemo(() => {
    let filtered = [...tasks];

    // Filter by status or priority
    if (filter === "Completed") filtered = filtered.filter((t) => t.completed);
    else if (filter === "Pending") filtered = filtered.filter((t) => !t.completed);
    else if (["Low", "Medium", "High"].includes(filter))
      filtered = filtered.filter((t) => t.priority === filter);

    // Search by title/description (case-insensitive)
    if (debouncedSearch) {
      const searchLower = debouncedSearch.toLowerCase();
      filtered = filtered.filter(
        (t) =>
          t.title.toLowerCase().includes(searchLower) ||
          t.description.toLowerCase().includes(searchLower)
      );
    }

    return filtered;
  }, [tasks, filter, debouncedSearch]);

  // Task Mail Automation (Simulated Cron)
  useEffect(() => {
    const checkPendingTasks = () => {
      const pendingTasks = tasks.filter((t) => !t.completed);
      if (pendingTasks.length > 0) {
        console.log("🔔 Pending Tasks Reminder:");
        pendingTasks.forEach((t) =>
          console.log(`Task: ${t.title}, Due: ${t.due}`)
        );
      } else {
        console.log("All tasks completed. No pending tasks!");
      }
    };

    // Run immediately once
    checkPendingTasks();

    // Set interval to run every 20 minutes
    const interval = setInterval(checkPendingTasks, 20 * 60 * 1000);

    // Cleanup on unmount
    return () => clearInterval(interval);
  }, [tasks]);

  return (
    <div className="p-10">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Task Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>

      {/* Task Form */}
      <TaskForm addTask={addTask} />

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center my-4 gap-4">
        {/* Filters */}
        <div className="space-x-2 flex flex-wrap">
          {["All", "Completed", "Pending", "Low", "Medium", "High"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded mb-2 ${
                filter === f ? "bg-blue-600 text-white" : "bg-gray-200"
              } hover:bg-blue-500 hover:text-white transition`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-2">
          <label htmlFor="search" className="font-semibold">
            Search Tasks:
          </label>
          <input
            id="search"
            type="text"
            placeholder="Enter title or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-2 rounded w-full md:w-64"
          />
        </div>
      </div>

      {/* Task List */}
      <div>
        <h2 className="text-xl font-semibold mb-3">Tasks</h2>
        {filteredTasks.length > 0 ? (
          <TaskList tasks={filteredTasks} setTasks={setTasks} />
        ) : (
          <p className="text-gray-500">No tasks found.</p>
        )}
      </div>
    </div>
  );
};

export default TaskDashboard;
