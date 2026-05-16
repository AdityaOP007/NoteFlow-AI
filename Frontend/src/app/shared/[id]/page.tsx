import { notFound } from "next/navigation";
import { format } from "date-fns";
import { Box, Share2, Copy } from "lucide-react";
import { MOCK_NOTES } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

export default async function SharedNotePage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const note = MOCK_NOTES.find((n) => n.id === params.id);

  if (!note) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center">
      <header className="w-full h-14 border-b border-border bg-background/95 backdrop-blur flex items-center justify-between px-4 sm:px-8 max-w-4xl mx-auto">
        <div className="flex items-center gap-2 font-bold text-lg text-primary">
          <Box className="w-5 h-5" />
          <span>Lumina Notes</span>
        </div>
        
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground hidden sm:inline-flex items-center gap-1">
            <Share2 className="w-3 h-3" />
            Shared publicly
          </span>
          <Button variant="outline" size="sm" className="h-8 text-xs">
            <Copy className="w-3 h-3 mr-2" />
            Copy Link
          </Button>
          <Button size="sm" className="h-8 text-xs">
            Sign up
          </Button>
        </div>
      </header>
      
      <main className="w-full max-w-3xl flex-1 py-12 px-6 sm:px-12">
        <div className="mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6 tracking-tight text-balance">
            {note.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground border-b border-border/50 pb-6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center font-medium text-xs">
                JD
              </div>
              <span className="font-medium text-foreground">Jane Doe</span>
            </div>
            <span>•</span>
            <time dateTime={note.updatedAt}>
              {format(new Date(note.updatedAt), "MMMM d, yyyy")}
            </time>
          </div>
        </div>
        
        <div 
          className="prose prose-sm dark:prose-invert sm:prose-base lg:prose-lg max-w-none prose-headings:font-bold prose-a:text-primary hover:prose-a:text-primary/80"
          dangerouslySetInnerHTML={{ __html: note.content }} 
        />
        
        <div className="mt-20 pt-8 border-t border-border flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 text-primary">
            <Box className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold mb-2">Create your own workspace</h3>
          <p className="text-muted-foreground mb-6 max-w-md text-balance">
            Join Lumina Notes to organize your thoughts, get AI summaries, and share your ideas with the world.
          </p>
          <Button size="lg" className="rounded-full px-8 shadow-lg">
            Get Started for Free
          </Button>
        </div>
      </main>
    </div>
  );
}
