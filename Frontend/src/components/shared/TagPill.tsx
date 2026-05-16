import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface TagPillProps {
  tag: string;
  className?: string;
  variant?: "default" | "secondary" | "outline" | "destructive";
}

// Generate a consistent color based on string hash
function stringToColorClass(str: string) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  const colors = [
    "bg-red-500/10 text-red-500 hover:bg-red-500/20 border-red-500/20",
    "bg-orange-500/10 text-orange-500 hover:bg-orange-500/20 border-orange-500/20",
    "bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 border-amber-500/20",
    "bg-green-500/10 text-green-500 hover:bg-green-500/20 border-green-500/20",
    "bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 border-emerald-500/20",
    "bg-teal-500/10 text-teal-500 hover:bg-teal-500/20 border-teal-500/20",
    "bg-cyan-500/10 text-cyan-500 hover:bg-cyan-500/20 border-cyan-500/20",
    "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 border-blue-500/20",
    "bg-indigo-500/10 text-indigo-500 hover:bg-indigo-500/20 border-indigo-500/20",
    "bg-violet-500/10 text-violet-500 hover:bg-violet-500/20 border-violet-500/20",
    "bg-purple-500/10 text-purple-500 hover:bg-purple-500/20 border-purple-500/20",
    "bg-fuchsia-500/10 text-fuchsia-500 hover:bg-fuchsia-500/20 border-fuchsia-500/20",
    "bg-pink-500/10 text-pink-500 hover:bg-pink-500/20 border-pink-500/20",
    "bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 border-rose-500/20",
  ];
  
  return colors[Math.abs(hash) % colors.length];
}

export function TagPill({ tag, className, variant }: TagPillProps) {
  if (variant) {
    return <Badge variant={variant} className={className}>{tag}</Badge>;
  }

  return (
    <Badge 
      variant="outline" 
      className={cn(
        "font-normal text-xs px-2 py-0.5 rounded-md transition-colors border",
        stringToColorClass(tag),
        className
      )}
    >
      {tag}
    </Badge>
  );
}
