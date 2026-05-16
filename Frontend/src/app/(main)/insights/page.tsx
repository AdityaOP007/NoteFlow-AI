"use client";

import { useTheme } from "next-themes";
import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Zap, Target, ArrowUp, CalendarDays, Brain } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MOCK_ACTIVITY_DATA, MOCK_TAGS } from "@/lib/mock-data";

export default function InsightsPage() {
  const { theme } = useTheme();
  
  const primaryColor = theme === "dark" ? "#818cf8" : "#4f46e5";
  const accentColor = theme === "dark" ? "#a78bfa" : "#8b5cf6";
  const mutedColor = theme === "dark" ? "#1e293b" : "#f1f5f9";

  const COLORS = [primaryColor, accentColor, '#ec4899', '#f59e0b', '#10b981', '#6366f1'];

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Productivity Insights</h1>
        <p className="text-muted-foreground mt-1">Analyze your note-taking habits and AI usage.</p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-primary/10 to-transparent border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              Productivity Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2">
              <span className="text-4xl font-bold text-primary">85</span>
              <span className="text-sm text-primary/80 mb-1">/ 100</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
              <ArrowUp className="w-3 h-3 text-green-500" />
              <span className="text-green-500 font-medium">Top 15%</span> of all users
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Brain className="w-4 h-4 text-accent" />
              AI Automation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2">
              <span className="text-4xl font-bold text-accent">12.5h</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Time saved using AI summaries this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Target className="w-4 h-4 text-green-500" />
              Focus Streak
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2">
              <span className="text-4xl font-bold">14</span>
              <span className="text-sm text-muted-foreground mb-1">days</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Your longest streak this year!
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
        {/* Activity Bar Chart */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>Daily Activity</CardTitle>
            <CardDescription>Notes created vs AI usage</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={MOCK_ACTIVITY_DATA}
                  margin={{ top: 20, right: 0, left: -20, bottom: 0 }}
                >
                  <XAxis 
                    dataKey="day" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
                  />
                  <Tooltip 
                    cursor={{ fill: mutedColor }}
                    contentStyle={{ 
                      backgroundColor: "var(--color-card)", 
                      borderColor: "var(--color-border)",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)"
                    }}
                  />
                  <Bar dataKey="notes" name="Notes" fill={primaryColor} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="ai" name="AI Uses" fill={accentColor} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Tags Donut Chart */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>Topic Distribution</CardTitle>
            <CardDescription>Most used tags across your workspace</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={MOCK_TAGS}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={110}
                    paddingAngle={2}
                    dataKey="count"
                    stroke="none"
                  >
                    {MOCK_TAGS.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "var(--color-card)", 
                      borderColor: "var(--color-border)",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                      border: "1px solid var(--color-border)"
                    }}
                    itemStyle={{ color: "var(--color-foreground)" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            <div className="flex flex-wrap justify-center gap-3 mt-4">
              {MOCK_TAGS.slice(0, 4).map((tag, i) => (
                <div key={tag.name} className="flex items-center gap-1.5 text-xs">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="capitalize text-muted-foreground">{tag.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        {/* Heatmap (Simplified CSS Grid representation) */}
        <Card className="col-span-1 lg:col-span-2 border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarDays className="w-5 h-5" />
              Contribution Heatmap
            </CardTitle>
            <CardDescription>Your note-taking activity over the last 3 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-end mb-2 text-xs text-muted-foreground">
              <span>Less</span>
              <div className="flex gap-1 mx-2">
                <div className="w-3 h-3 rounded-sm bg-muted" />
                <div className="w-3 h-3 rounded-sm bg-primary/20" />
                <div className="w-3 h-3 rounded-sm bg-primary/40" />
                <div className="w-3 h-3 rounded-sm bg-primary/60" />
                <div className="w-3 h-3 rounded-sm bg-primary" />
              </div>
              <span>More</span>
            </div>
            
            <div className="w-full overflow-x-auto pb-4">
              <div className="flex gap-1 min-w-max">
                {Array.from({ length: 13 }).map((_, colIndex) => (
                  <div key={colIndex} className="flex flex-col gap-1">
                    {Array.from({ length: 7 }).map((_, rowIndex) => {
                      // Generate random intensity (0-4) with a bias towards 0
                      const intensity = Math.random() > 0.6 ? Math.floor(Math.random() * 4) + 1 : 0;
                      
                      const colors = [
                        "bg-muted hover:bg-muted/80", 
                        "bg-primary/20 hover:bg-primary/30", 
                        "bg-primary/40 hover:bg-primary/50", 
                        "bg-primary/70 hover:bg-primary/80", 
                        "bg-primary hover:bg-primary/90"
                      ];
                      
                      return (
                        <div 
                          key={`${colIndex}-${rowIndex}`} 
                          className={`w-4 h-4 sm:w-5 sm:h-5 rounded-sm transition-colors cursor-pointer ${colors[intensity]}`}
                          title={`Activity level: ${intensity}`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
