"use client";

import { useTheme } from "next-themes";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MOCK_ACTIVITY_DATA } from "@/lib/mock-data";

export function ActivityChart() {
  const { theme } = useTheme();
  
  // Provide fallback colors for SSR/initial render
  const primaryColor = theme === "dark" ? "#818cf8" : "#4f46e5";
  const accentColor = theme === "dark" ? "#a78bfa" : "#8b5cf6";

  return (
    <Card className="col-span-1 lg:col-span-3 border-border/50">
      <CardHeader>
        <CardTitle>Activity Overview</CardTitle>
        <CardDescription>Your note-taking and AI usage this week</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={MOCK_ACTIVITY_DATA}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorNotes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={primaryColor} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={primaryColor} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorAi" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={accentColor} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={accentColor} stopOpacity={0} />
                </linearGradient>
              </defs>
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
                contentStyle={{ 
                  backgroundColor: "var(--color-card)", 
                  borderColor: "var(--color-border)",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)"
                }}
                itemStyle={{ color: "var(--color-foreground)" }}
              />
              <Area 
                type="monotone" 
                dataKey="notes" 
                name="Notes Created"
                stroke={primaryColor} 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorNotes)" 
              />
              <Area 
                type="monotone" 
                dataKey="ai" 
                name="AI Summaries"
                stroke={accentColor} 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorAi)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
