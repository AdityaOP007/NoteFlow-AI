import { format } from "date-fns";
import { Sparkles, FileText, Tags, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { MOCK_DASHBOARD_STATS } from "@/lib/mock-data";

export function WelcomeCard() {
  const today = new Date();
  
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-background p-8 border border-primary/10">
      <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-primary/20 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-64 h-64 bg-accent/20 rounded-full blur-3xl opacity-50 pointer-events-none" />
      
      <div className="relative z-10">
        <h2 className="text-3xl font-bold tracking-tight mb-2">Good morning, Jane! 👋</h2>
        <p className="text-muted-foreground mb-6">
          It's {format(today, "EEEE, MMMM do, yyyy")}. You have 3 tasks to complete today.
        </p>
        
        <div className="flex flex-wrap gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/80 border border-border/50 text-sm font-medium shadow-sm backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-primary" />
            <span>AI has generated 2 insights overnight</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function StatsCards() {
  const stats = [
    {
      title: "Total Notes",
      value: MOCK_DASHBOARD_STATS.totalNotes,
      icon: FileText,
      trend: "+12% this month",
      trendUp: true,
    },
    {
      title: "AI Summaries",
      value: MOCK_DASHBOARD_STATS.aiSummaries,
      icon: Sparkles,
      trend: "+24% this month",
      trendUp: true,
      iconColor: "text-primary",
    },
    {
      title: "Active Tags",
      value: MOCK_DASHBOARD_STATS.tagsUsed,
      icon: Tags,
      trend: "+2 new this week",
      trendUp: true,
    },
    {
      title: "Productivity Score",
      value: MOCK_DASHBOARD_STATS.productivityScore,
      icon: TrendingUp,
      trend: "Top 15% of users",
      trendUp: true,
      iconColor: "text-green-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card key={index} className="overflow-hidden border-border/50 shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 mb-4">
              <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
              <div className={`p-2 rounded-lg bg-muted ${stat.iconColor ? stat.iconColor.replace('text-', 'bg-').replace('-500', '-500/10') : ''}`}>
                <stat.icon className={`h-4 w-4 ${stat.iconColor || 'text-foreground'}`} />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold tracking-tight">{stat.value}</span>
              <span className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                {stat.trendUp && <TrendingUp className="h-3 w-3 text-green-500" />}
                <span className={stat.trendUp ? "text-green-500 font-medium" : ""}>{stat.trend}</span>
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
