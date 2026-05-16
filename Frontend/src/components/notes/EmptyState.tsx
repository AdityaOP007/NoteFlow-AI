"use client";

import { FileText, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function EmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
        <div className="w-[500px] h-[500px] rounded-full border-[40px] border-primary" />
      </div>
      
      <motion.div 
        className="relative z-10 flex flex-col items-center max-w-md text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="w-20 h-20 bg-muted rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-border/50">
          <FileText className="w-10 h-10 text-muted-foreground/50" />
        </div>
        
        <h3 className="text-2xl font-bold mb-2">No note selected</h3>
        <p className="text-muted-foreground mb-8 text-balance">
          Select a note from the sidebar to view its contents, or create a new note to start capturing your thoughts.
        </p>
        
        <Button size="lg" className="gap-2 shadow-lg hover:shadow-xl transition-all">
          <PlusCircle className="w-5 h-5" />
          Create New Note
        </Button>
      </motion.div>
    </div>
  );
}
