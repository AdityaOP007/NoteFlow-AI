"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { format } from "date-fns";
import { Save, CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Note } from "@/lib/mock-data";
import { EditorToolbar } from "./EditorToolbar";
import { TagPill } from "@/components/shared/TagPill";

interface NoteEditorProps {
  note: Note;
}

export function NoteEditor({ note }: NoteEditorProps) {
  const [saveStatus, setSaveStatus] = useState<"saved" | "saving" | "editing">("saved");
  
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Placeholder.configure({
        placeholder: "Start writing...",
        emptyEditorClass: "is-editor-empty",
      }),
    ],
    content: note.content,
    editorProps: {
      attributes: {
        class: "prose prose-sm dark:prose-invert sm:prose-base lg:prose-lg xl:prose-xl focus:outline-none max-w-none px-8 py-6",
      },
    },
    onUpdate: () => {
      setSaveStatus("editing");
      // Simulate auto-save debounce
      const timeout = setTimeout(() => {
        setSaveStatus("saving");
        setTimeout(() => setSaveStatus("saved"), 800);
      }, 1000);
      
      return () => clearTimeout(timeout);
    },
  });

  // Reset content when note changes
  useEffect(() => {
    if (editor && note.content !== editor.getHTML()) {
      editor.commands.setContent(note.content);
    }
  }, [note.id, editor]);

  return (
    <div className="flex flex-col h-full bg-background relative">
      <EditorToolbar editor={editor} />
      
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto pt-10 pb-32 px-4 sm:px-8">
          <div className="mb-8 px-8">
            <input 
              type="text" 
              defaultValue={note.title}
              className="text-4xl font-bold bg-transparent border-none outline-none w-full placeholder:text-muted-foreground/50"
              placeholder="Note Title"
              onChange={() => setSaveStatus("editing")}
            />
            
            <div className="flex flex-wrap items-center gap-4 mt-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <span>Last edited {format(new Date(note.updatedAt), "MMM d, yyyy 'at' h:mm a")}</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  {saveStatus === "saved" && <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />}
                  {saveStatus === "saving" && <Save className="w-3.5 h-3.5 animate-pulse text-primary" />}
                  {saveStatus === "editing" && <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mx-1" />}
                  <span className="text-xs">
                    {saveStatus === "saved" ? "Saved" : saveStatus === "saving" ? "Saving..." : "Unsaved changes"}
                  </span>
                </div>
              </div>
              
              {note.tags.length > 0 && (
                <div className="flex gap-1.5 items-center flex-wrap">
                  <span className="mr-1">Tags:</span>
                  {note.tags.map(tag => (
                    <TagPill key={tag} tag={tag} />
                  ))}
                </div>
              )}
            </div>
          </div>
          
          <EditorContent editor={editor} />
        </div>
      </div>
    </div>
  );
}
