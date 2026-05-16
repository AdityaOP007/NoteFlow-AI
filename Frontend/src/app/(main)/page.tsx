import { WelcomeCard, StatsCards } from "@/components/dashboard/DashboardCards";
import { ActivityChart } from "@/components/dashboard/ActivityChart";
import { RecentNotes, ActivityTimeline, QuickActions } from "@/components/dashboard/DashboardWidgets";

export default function DashboardPage() {
  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto">
      <WelcomeCard />
      <StatsCards />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <RecentNotes />
        <ActivityTimeline />
      </div>
      
      <div className="pt-2">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <QuickActions />
      </div>
      
      <div className="pt-2">
        <ActivityChart />
      </div>
    </div>
  );
}
