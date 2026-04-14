import NoteForm from "@/components/NoteForm";
import NoteList from "@/components/NoteList";
import { Note } from "@/types/note";

async function getNotes(): Promise<Note[]> {
  try {
    const res = await fetch("http://localhost:5000/api/notes", {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      console.error("Backend returned an error status");
      return [];
    }

    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Fetch failed. Is the backend running?", error);
    return [];
  }
}

export default async function Home() {
  const notes = await getNotes();

  return (
    <main className="min-h-screen bg-stone-50">
      {/* Top nav bar */}
      <div className="border-b border-stone-200 bg-white">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="font-serif text-base text-stone-800 tracking-wide">
              My Notes
            </span>
          </div>
          <span className="text-xs font-medium uppercase tracking-widest text-stone-400">
            {notes.length} {notes.length === 1 ? "note" : "notes"}
          </span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10 flex flex-col gap-10">
        {/* Hero */}
        <header>
          <h1 className="font-serif text-4xl font-normal text-stone-900 leading-tight">
            Capture your thoughts.
          </h1>
          <p className="text-stone-400 mt-1.5 text-sm tracking-wide">
            Everything you write stays right here.
          </p>
        </header>

        {/* Note form */}
        <section>
          <NoteForm />
        </section>

        {/* Notes list */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <h2 className="text-xs font-medium uppercase tracking-widest text-stone-400">
              Recent notes
            </h2>
            <div className="flex-1 h-px bg-stone-200" />
          </div>

          {notes.length > 0 ? (
            <NoteList notes={notes} />
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center mb-4">
                <svg
                  className="w-5 h-5 text-stone-400"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10 4v12M4 10h12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <p className="text-stone-500 text-sm font-medium">No notes yet</p>
              <p className="text-stone-400 text-xs mt-1">
                Add your first note above to get started.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}