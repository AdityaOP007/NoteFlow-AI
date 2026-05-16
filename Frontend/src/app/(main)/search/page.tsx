"use client";

import { useState } from "react";
import Link from "next/link";
import { Search as SearchIcon, Filter, Clock, ArrowRight, Tags } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MOCK_NOTES, MOCK_TAGS } from "@/lib/mock-data";
import { TagPill } from "@/components/shared/TagPill";
import { formatDistanceToNow } from "date-fns";

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  // Simple filtering logic
  const filteredNotes = MOCK_NOTES.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          note.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = activeTag ? note.tags.includes(activeTag) : true;
    
    return matchesSearch && matchesTag;
  });

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-5xl mx-auto h-full flex flex-col">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Search & Filter</h1>
        <p className="text-muted-foreground">Find anything in your workspace.</p>
      </div>

      <div className="relative">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input 
          type="search" 
          placeholder="Search for notes, concepts, or action items..." 
          className="pl-10 h-12 bg-card text-base border-border/50 shadow-sm"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Button variant="outline" size="sm" className="absolute right-2 top-1/2 -translate-y-1/2 h-8 hidden sm:flex">
          <Filter className="mr-2 h-3.5 w-3.5" />
          Filters
        </Button>
      </div>

      <div className="flex gap-6 flex-col md:flex-row flex-1 min-h-0">
        {/* Left sidebar - Tags */}
        <div className="w-full md:w-64 shrink-0 space-y-4">
          <div className="font-medium flex items-center gap-2 border-b border-border pb-2">
            <Tags className="h-4 w-4" />
            Tags
          </div>
          <div className="flex flex-wrap md:flex-col gap-2">
            <Badge 
              variant={activeTag === null ? "default" : "outline"}
              className="cursor-pointer justify-start py-1 px-3 md:w-full md:rounded-md"
              onClick={() => setActiveTag(null)}
            >
              All Notes
            </Badge>
            {MOCK_TAGS.map(tag => (
              <Badge 
                key={tag.name}
                variant={activeTag === tag.name ? "default" : "outline"}
                className="cursor-pointer justify-between py-1 px-3 md:w-full md:rounded-md border-border/50"
                onClick={() => setActiveTag(tag.name === activeTag ? null : tag.name)}
              >
                <span className="capitalize font-normal">{tag.name}</span>
                <span className="text-[10px] text-muted-foreground ml-2 bg-muted px-1.5 rounded-full">{tag.count}</span>
              </Badge>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto pr-2 pb-10 space-y-4">
          <div className="text-sm text-muted-foreground mb-2">
            Found {filteredNotes.length} results
          </div>
          
          {filteredNotes.length === 0 ? (
            <div className="text-center py-20 px-4">
              <SearchIcon className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-medium">No results found</h3>
              <p className="text-muted-foreground mt-1">Try adjusting your search query or removing filters.</p>
              <Button variant="outline" className="mt-4" onClick={() => { setSearchQuery(""); setActiveTag(null); }}>
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="grid gap-4">
              {filteredNotes.map(note => (
                <Link key={note.id} href={`/notes/${note.id}`}>
                  <div className="group p-5 rounded-xl border border-border/40 bg-card hover:border-primary/30 hover:shadow-md transition-all">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                        {note.title}
                      </h3>
                      <span className="text-xs text-muted-foreground whitespace-nowrap ml-4 flex items-center shrink-0">
                        <Clock className="w-3.5 h-3.5 mr-1" />
                        {formatDistanceToNow(new Date(note.updatedAt), { addSuffix: true })}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm line-clamp-2 mb-4 text-balance">
                      {note.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        {note.tags.map(tag => (
                          <TagPill key={tag} tag={tag} />
                        ))}
                      </div>
                      <div className="text-primary text-xs font-medium flex items-center opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0">
                        Open <ArrowRight className="w-3.5 h-3.5 ml-1" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
