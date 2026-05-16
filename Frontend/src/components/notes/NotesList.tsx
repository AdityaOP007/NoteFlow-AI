"use client";

import Link from "next/link";
import { Search, Filter, SortDesc } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { NoteCard } from "./NoteCard";
import { MOCK_NOTES } from "@/lib/mock-data";

interface NotesListProps {
  activeNoteId?: string;
}

export function NotesList({ activeNoteId }: NotesListProps) {
  return (
    <div className="flex flex-col h-full w-full max-w-sm border-r border-border bg-sidebar/50 backdrop-blur-sm">
      <div className="p-4 border-b border-border space-y-3">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            type="search" 
            placeholder="Search notes..." 
            className="pl-9 bg-background shadow-sm border-border/50 h-9"
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="h-8 flex-1 bg-background text-xs">
            <Filter className="mr-2 h-3 w-3" />
            Filter
          </Button>
          <Button variant="outline" size="sm" className="h-8 flex-1 bg-background text-xs">
            <SortDesc className="mr-2 h-3 w-3" />
            Sort
          </Button>
        </div>
      </div>
      
      <ScrollArea className="flex-1">
        <div className="flex flex-col">
          {MOCK_NOTES.map(note => (
            <Link key={note.id} href={`/notes/${note.id}`}>
              <NoteCard note={note} isActive={note.id === activeNoteId} />
            </Link>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
