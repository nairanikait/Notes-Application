"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import { Note } from "@/types/note";

interface NoteListProps {
  notes: Note[];
}

const NoteList = ({ notes = [] }: NoteListProps) => {
  const router = useRouter();

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`http://localhost:5000/api/notes/${id}`);
      router.refresh();
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {notes?.map((note) => (
        <div
          key={note._id}
          className="flex flex-col justify-between p-4 border rounded-lg shadow-sm bg-white hover:shadow-md transition min-h-[150px]"
        >
          <div className="overflow-hidden">
            <h3 className="font-bold text-lg mb-2 text-gray-800 truncate">
              {note.title || "Untitled Note"}
            </h3>
            <p className="text-gray-600 text-sm whitespace-pre-wrap break-words">
              {note.content}
            </p>
          </div>

          <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
            {/* 👇 CHANGED: full date + time stamp */}
            <span className="text-[11px] text-gray-400 tabular-nums tracking-wide">
              {note.createdAt
                ? new Date(note.createdAt).toLocaleString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : "Pending..."}
            </span>

            <button
              onClick={() => handleDelete(note._id)}
              className="text-red-500 hover:text-red-700 text-sm font-medium p-1"
            >
              Delete
            </button>
          </div>
        </div>
      ))}

      {(!notes || notes.length === 0) && (
        <p className="text-gray-500 col-span-full text-center py-10 italic">
          No notes yet. Add one above!
        </p>
      )}
    </div>
  );
};

export default NoteList;