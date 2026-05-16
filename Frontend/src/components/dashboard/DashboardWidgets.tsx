import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { Clock, Plus, Search, Sparkles, FolderOpen, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TagPill } from "@/components/shared/TagPill";
import { MOCK_NOTES, MOCK_TIMELINE } from "@/lib/mock-data";

export function RecentNotes() {
  const recentNotes = MOCK_NOTES.slice(0, 3);

  return (
    <Card className="col-span-1 lg:col-span-2 border-border/50 flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="space-y-1">
          <CardTitle>Recent Notes</CardTitle>
          <CardDescription>Pick up where you left off</CardDescription>
        </div>
        <Link href="/notes" className="hidden sm:flex h-7 px-2.5 text-[0.8rem] items-center justify-center rounded-[12px] font-medium transition-colors hover:bg-muted hover:text-foreground">
          View all <ArrowRight className="ml-2 w-4 h-4" />
        </Link>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="space-y-4 mt-2">
          {recentNotes.map((note) => (
            <Link key={note.id} href={`/notes/${note.id}`}>
              <div className="group block p-4 rounded-xl border border-border/40 bg-card hover:bg-muted/30 hover:border-border transition-all">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-base group-hover:text-primary transition-colors line-clamp-1">
                    {note.title}
                  </h4>
                  <span className="text-xs text-muted-foreground whitespace-nowrap ml-2 flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {formatDistanceToNow(new Date(note.updatedAt), { addSuffix: true })}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                  {note.excerpt}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {note.tags.map(tag => (
                    <TagPill key={tag} tag={tag} />
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function ActivityTimeline() {
  return (
    <Card className="col-span-1 border-border/50">
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6 mt-2">
          {MOCK_TIMELINE.map((item, i) => (
            <div key={item.id} className="flex relative">
              {i !== MOCK_TIMELINE.length - 1 && (
                <div className="absolute top-6 left-2.5 bottom-[-24px] w-px bg-border" />
              )}
              <div className="relative z-10 w-5 h-5 rounded-full bg-background border-2 border-primary/30 flex items-center justify-center shrink-0 mt-0.5 mr-3">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>
              <div className="flex flex-col">
                <p className="text-sm">
                  <span className="text-muted-foreground">{item.action} </span>
                  <span className="font-medium">{item.target}</span>
                </p>
                <span className="text-xs text-muted-foreground mt-0.5">{item.time}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function QuickActions() {
  const actions = [
    { title: "New Note", icon: Plus, bg: "bg-blue-500/10 text-blue-500", border: "border-blue-500/20" },
    { title: "Search", icon: Search, bg: "bg-purple-500/10 text-purple-500", border: "border-purple-500/20" },
    { title: "Generate Summary", icon: Sparkles, bg: "bg-primary/10 text-primary", border: "border-primary/20" },
    { title: "Organize Tags", icon: FolderOpen, bg: "bg-orange-500/10 text-orange-500", border: "border-orange-500/20" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
      {actions.map((action, i) => (
        <Button 
          key={i} 
          variant="outline" 
          className="h-auto py-4 flex flex-col gap-2 items-center justify-center bg-card hover:bg-muted/50 border-border/50"
        >
          <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${action.bg} ${action.border}`}>
            <action.icon className="w-5 h-5" />
          </div>
          <span className="text-sm font-medium">{action.title}</span>
        </Button>
      ))}
    </div>
  );
}
