"use client";

import { useState } from "react";
import { Sparkles, FileText, CheckSquare, Lightbulb, RefreshCw, Copy, Check, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { motion, AnimatePresence } from "framer-motion";

export function AiLoadingAnimation({ text = "AI is thinking..." }: { text?: string }) {
  return (
    <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl border border-border/50">
      <div className="relative w-6 h-6 flex items-center justify-center">
        <Sparkles className="w-4 h-4 text-primary animate-pulse" />
        <div className="absolute inset-0 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
      <span className="text-sm font-medium text-muted-foreground animate-pulse">{text}</span>
    </div>
  );
}

function AiSummaryCard() {
  const [copied, setCopied] = useState(false);
  
  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-xl shadow-sm overflow-hidden"
    >
      <div className="bg-muted/50 px-4 py-2 flex items-center justify-between border-b border-border">
        <div className="flex items-center gap-2 text-xs font-semibold text-primary">
          <FileText className="w-3.5 h-3.5" />
          Summary
        </div>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={handleCopy}>
            {copied ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3 text-muted-foreground" />}
          </Button>
          <Button variant="ghost" size="icon" className="h-6 w-6">
            <RefreshCw className="w-3 h-3 text-muted-foreground" />
          </Button>
        </div>
      </div>
      <div className="p-4 text-sm leading-relaxed text-foreground">
        This document outlines the Q1 2025 Product Strategy, focusing primarily on user retention through a new AI integration and a revamped dashboard experience.
      </div>
    </motion.div>
  );
}

function AiActionItems() {
  const items = [
    "Finalize the AI features spec document",
    "Schedule design review for the dashboard revamp",
    "Define metrics for measuring user onboarding success"
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-xl shadow-sm overflow-hidden"
    >
      <div className="bg-muted/50 px-4 py-2 flex items-center justify-between border-b border-border">
        <div className="flex items-center gap-2 text-xs font-semibold text-primary">
          <CheckSquare className="w-3.5 h-3.5" />
          Action Items
        </div>
      </div>
      <div className="p-2 space-y-1">
        {items.map((item, i) => (
          <div key={i} className="flex items-start gap-2 p-2 hover:bg-muted/50 rounded-lg transition-colors group cursor-pointer">
            <Checkbox id={`task-${i}`} className="mt-0.5 border-muted-foreground" />
            <label htmlFor={`task-${i}`} className="text-sm cursor-pointer group-hover:text-foreground text-muted-foreground leading-tight">
              {item}
            </label>
          </div>
        ))}
      </div>
      <div className="p-2 pt-0">
        <Button variant="outline" size="sm" className="w-full text-xs h-7 border-dashed">
          Add all to task tracker
        </Button>
      </div>
    </motion.div>
  );
}

export function AiPanel() {
  const [loading, setLoading] = useState<string | null>(null);
  const [result, setResult] = useState<"summary" | "actions" | null>(null);

  const simulateAi = (type: "summary" | "actions") => {
    setLoading(type);
    setResult(null);
    setTimeout(() => {
      setLoading(null);
      setResult(type);
    }, 2000);
  };

  return (
    <div className="hidden xl:flex flex-col w-80 h-full border-l border-border bg-sidebar shrink-0">
      <div className="h-14 flex items-center px-4 border-b border-border">
        <div className="flex items-center gap-2 font-semibold text-sm">
          <Sparkles className="w-4 h-4 text-primary" />
          <span>AI Assistant</span>
        </div>
      </div>

      <ScrollArea className="flex-1 p-4">
        <div className="space-y-6">
          <Card className="border-primary/20 bg-primary/5 shadow-none">
            <CardHeader className="pb-2 pt-4 px-4">
              <CardTitle className="text-sm flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-amber-500" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="px-4 pb-4 space-y-2">
              <Button 
                variant="outline" 
                className="w-full justify-between bg-background shadow-sm hover:border-primary/50"
                onClick={() => simulateAi("summary")}
                disabled={!!loading}
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-primary" />
                  <span>Generate Summary</span>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-between bg-background shadow-sm hover:border-primary/50"
                onClick={() => simulateAi("actions")}
                disabled={!!loading}
              >
                <div className="flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-primary" />
                  <span>Extract Action Items</span>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </Button>
            </CardContent>
          </Card>

          <AnimatePresence mode="wait">
            {loading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                <AiLoadingAnimation text={loading === "summary" ? "Generating summary..." : "Extracting action items..."} />
              </motion.div>
            )}

            {result === "summary" && !loading && (
              <AiSummaryCard key="summary" />
            )}

            {result === "actions" && !loading && (
              <AiActionItems key="actions" />
            )}
          </AnimatePresence>

          {/* Dummy chat interface to make it look full */}
          {!loading && !result && (
            <div className="mt-8 flex flex-col items-center justify-center text-center px-4 opacity-50">
              <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mb-4 border border-border">
                <Sparkles className="w-5 h-5 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">Select a quick action above or start typing in the editor to get AI suggestions.</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
