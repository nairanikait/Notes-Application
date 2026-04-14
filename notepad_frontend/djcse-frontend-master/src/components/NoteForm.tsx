"use client";
import { useState, FormEvent } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

const NoteForm = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    try {
      await axios.post<{ title: string; content: string }>(
        "http://localhost:5000/api/notes",
        { title, content }
      );
      setTitle("");
      setContent("");
      router.refresh();
    } catch (error) {
      console.error("Error adding note:", error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm font-sans"
    >
      {/* Header */}
      <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-gray-100">
        <span className="w-2 h-2 rounded-full bg-emerald-500" />
        <span className="font-serif text-sm text-gray-700 tracking-wide">
          New note
        </span>
      </div>

      {/* Fields */}
      <div className="px-5 py-4 flex flex-col gap-4">
        <div>
          <label className="block text-[10px] font-medium uppercase tracking-widest text-gray-400 mb-1.5">
            Title
          </label>
          <input
            type="text"
            placeholder="Give your note a title…"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition"
          />
        </div>

        <div>
          <label className="block text-[10px] font-medium uppercase tracking-widest text-gray-400 mb-1.5">
            Content
          </label>
          <textarea
            placeholder="Start writing…"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none resize-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 transition leading-relaxed"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-gray-100 flex justify-end">
        <button
          type="submit"
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
        >
          <svg
            className="w-3.5 h-3.5"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M13.5 3.5L6 11 2.5 7.5"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Save note
        </button>
      </div>
    </form>
  );
};

export default NoteForm;