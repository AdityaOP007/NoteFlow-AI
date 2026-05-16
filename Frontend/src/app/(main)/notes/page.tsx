import { NotesList } from "@/components/notes/NotesList";
import { EmptyState } from "@/components/notes/EmptyState";
import { AiPanel } from "@/components/ai/AiPanel";

export default function NotesPage() {
  return (
    <div className="flex h-full w-full overflow-hidden">
      <NotesList />
      <EmptyState />
      <AiPanel />
    </div>
  );
}
