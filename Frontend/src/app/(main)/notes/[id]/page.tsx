import { notFound } from "next/navigation";
import { NotesList } from "@/components/notes/NotesList";
import { NoteEditor } from "@/components/notes/NoteEditor";
import { AiPanel } from "@/components/ai/AiPanel";
import { MOCK_NOTES } from "@/lib/mock-data";

export default async function SingleNotePage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const note = MOCK_NOTES.find((n) => n.id === params.id);

  if (!note) {
    notFound();
  }

  return (
    <div className="flex h-full w-full overflow-hidden">
      <div className="hidden md:block">
        <NotesList activeNoteId={note.id} />
      </div>
      <div className="flex-1 flex flex-col min-w-0 bg-background overflow-hidden relative">
        <NoteEditor note={note} />
      </div>
      <AiPanel />
    </div>
  );
}
