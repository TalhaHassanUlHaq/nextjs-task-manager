"use client";

import { useState } from "react";

type TaskFormProps = {
  addTask: (title: string, description: string) => void;
};

export default function TaskForm({
  addTask,
}: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit() {
    if (!title.trim()) return;

    addTask(title, description);

    setTitle("");
    setDescription("");
  }

  return (
    <div className="space-y-4">

      <input
        className="border p-2 w-full"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="border p-2 w-full"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Add Task
      </button>

    </div>
  );
}