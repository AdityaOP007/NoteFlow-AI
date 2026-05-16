import { 
  LayoutDashboard, 
  FileText, 
  Archive, 
  Users, 
  Tags, 
  Sparkles, 
  Settings 
} from "lucide-react";

export const NAV_ITEMS = [
  {
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
  },
  {
    title: "All Notes",
    url: "/notes",
    icon: FileText,
  },
  {
    title: "Archived",
    url: "/notes?filter=archived",
    icon: Archive,
  },
  {
    title: "Shared Notes",
    url: "/shared",
    icon: Users,
  },
  {
    title: "Tags",
    url: "/search?type=tags",
    icon: Tags,
  },
  {
    title: "AI Insights",
    url: "/insights",
    icon: Sparkles,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
];
