"use client";

import { Bell, Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { UserMenu } from "@/components/shared/UserMenu";
import { MobileDrawer } from "./MobileDrawer";

export function Header() {
  return (
    <header className="h-14 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-40 flex items-center px-4 md:px-6 gap-4">
      <div className="flex items-center gap-2 md:hidden">
        <MobileDrawer />
      </div>
      
      <div className="flex-1 flex justify-end md:justify-between items-center">
        <div className="hidden md:flex flex-1 max-w-md">
          <Button 
            variant="outline" 
            className="w-full justify-start text-muted-foreground shadow-none bg-muted/50 border-border/50 h-9"
            onClick={() => {
              // Trigger command palette open
              document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }));
            }}
          >
            <Search className="mr-2 h-4 w-4" />
            <span>Search notes, tags, or commands...</span>
            <kbd className="pointer-events-none ml-auto inline-flex h-5 select-none items-center gap-1 rounded border bg-background px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
              <span className="text-xs">⌘</span>K
            </kbd>
          </Button>
        </div>

        <div className="flex items-center gap-2 md:gap-4 ml-auto">
          <Button variant="outline" size="sm" className="hidden md:flex h-9 bg-primary/5 text-primary border-primary/20 hover:bg-primary/10">
            <Sparkles className="mr-2 h-4 w-4" />
            AI Assistant
          </Button>
          
          <Button variant="ghost" size="icon" className="h-9 w-9 relative">
            <Bell className="h-4 w-4" />
            <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-destructive border-[1.5px] border-background" />
            <span className="sr-only">Notifications</span>
          </Button>
          
          <ThemeToggle />
          <div className="hidden md:block w-px h-6 bg-border mx-1" />
          <UserMenu />
        </div>
      </div>
    </header>
  );
}
