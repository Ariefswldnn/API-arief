"use client";

import { useState } from "react";

export default function SearchBar({ onSearch }: any) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!input) return;
    onSearch(input);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-xl shadow mb-6 flex gap-2"
    >
      <input
        className="flex-1 p-2 border rounded text-black"
        placeholder="Cari kota..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button className="bg-blue-600 text-white px-4 rounded">
        Cari
      </button>
    </form>
  );
}