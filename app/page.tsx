"use client";


import TaskForm from "./components/TaskForm";
import TaskCard from "./components/TaskCard";
import { useEffect, useState } from "react";

export default function Home() {
  const [tasks, setTasks] = useState<
    {
      _id: string;
      title: string;
      description: string;
      completed: boolean;
    }[]
  >([]);
  useEffect(() => {
  async function fetchTasks() {
    const response = await fetch("/api/tasks");

    const data = await response.json();

    setTasks(data);
  }

  fetchTasks();
}, []);
  
async function addTask(title: string, description: string) {
  await fetch("/api/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title,
      description,
    }),
  });

  await fetchTasks();
}

async function deleteTask(id: string) {
  await fetch(`/api/tasks/${id}`, {
    method: "DELETE",
  });

  await fetchTasks();
}


async function fetchTasks() {
  const response = await fetch("/api/tasks");

  const data = await response.json();

  setTasks(data);
}

  return (
    <main className="min-h-screen p-10">
      <h1 className="text-4xl font-bold mb-8">
        Task Manager
      </h1>

      <TaskForm addTask={addTask} />

      <div className="mt-8 space-y-4">
        {tasks.map((task, index) => (
          <TaskCard
            key={task._id}
            id={task._id}
            title={task.title}
            description={task.description}
            deleteTask={deleteTask}
          />
        ))}
      </div>
    </main>
  );
}
