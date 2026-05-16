import { formatDistanceToNow } from "date-fns";
import { Pin, Clock, MoreVertical, Archive, Trash } from "lucide-react";
import { cn } from "@/lib/utils";
import { TagPill } from "@/components/shared/TagPill";
import { Note } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface NoteCardProps {
  note: Note;
  isActive?: boolean;
}

export function NoteCard({ note, isActive }: NoteCardProps) {
  return (
    <div 
      className={cn(
        "group relative flex flex-col p-4 border-b border-border/50 hover:bg-muted/50 cursor-pointer transition-colors",
        isActive ? "bg-muted/80" : "bg-transparent"
      )}
    >
      {isActive && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-md" />
      )}
      
      <div className="flex items-start justify-between mb-1">
        <h4 className={cn(
          "font-semibold text-sm line-clamp-1 pr-6",
          isActive ? "text-primary" : "text-foreground"
        )}>
          {note.title}
        </h4>
        
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity absolute right-2 top-3">
          <DropdownMenu>
            <DropdownMenuTrigger 
              render={
                <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full hover:bg-background" />
              }
            >
              <MoreVertical className="h-3 w-3" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuItem>
                <Pin className="mr-2 h-4 w-4" />
                {note.isPinned ? "Unpin" : "Pin"}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Archive className="mr-2 h-4 w-4" />
                Archive
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive focus:text-destructive">
                <Trash className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        
        {note.isPinned && !isActive && (
          <Pin className="h-3 w-3 text-muted-foreground absolute right-4 top-4 rotate-45" />
        )}
      </div>
      
      <p className="text-xs text-muted-foreground line-clamp-2 mb-3 pr-2">
        {note.excerpt}
      </p>
      
      <div className="flex items-center justify-between mt-auto">
        <div className="flex flex-wrap gap-1">
          {note.tags.slice(0, 2).map(tag => (
            <TagPill key={tag} tag={tag} />
          ))}
          {note.tags.length > 2 && (
            <span className="text-[10px] text-muted-foreground flex items-center ml-1">
              +{note.tags.length - 2}
            </span>
          )}
        </div>
        
        <div className="flex items-center text-[10px] text-muted-foreground whitespace-nowrap ml-2">
          <Clock className="w-3 h-3 mr-1" />
          {formatDistanceToNow(new Date(note.updatedAt))}
        </div>
      </div>
    </div>
  );
}
