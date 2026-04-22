"use client";

import { useState } from "react";

/* 🧠 AI LOGIC (same file) */
function analyzeTask(text: string) {
  text = text.toLowerCase();

  let priority = "Medium";
  let deadline: string | null = null;

  if (text.includes("urgent") || text.includes("important")) {
    priority = "High";
  }

  if (text.includes("kal")) {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    deadline = d.toISOString().split("T")[0];
  }

  if (text.includes("today")) {
    priority = "High";
    deadline = new Date().toISOString().split("T")[0];
  }

  return {
    id: Date.now(),
    task: text,
    priority,
    deadline,
  };
}

export default function Home() {
  const [text, setText] = useState("");
  const [tasks, setTasks] = useState<any[]>([]);

  /* ➕ Add Task (AI processed) */
  const addTask = () => {
    if (!text.trim()) return;

    const aiTask = analyzeTask(text);
    setTasks([aiTask, ...tasks]);
    setText("");
  };

  /* ❌ Delete Task */
  const deleteTask = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>🧠 AI Task Manager (Single Page)</h1>

      {/* INPUT */}
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter task (e.g. kal assignment submit karna hai)"
        style={{ padding: 10, width: 300 }}
      />

      <button onClick={addTask} style={{ marginLeft: 10 }}>
        Add Task
      </button>

      {/* TASK LIST */}
      <div style={{ marginTop: 20 }}>
        {tasks.map((t) => (
          <div
            key={t.id}
            style={{
              padding: 10,
              marginBottom: 10,
              border: "1px solid #ccc",
            }}
          >
            <h3>{t.task}</h3>
            <p>🔥 Priority: {t.priority}</p>
            <p>📅 Deadline: {t.deadline || "Not set"}</p>

            <button onClick={() => deleteTask(t.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}