"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { NAV_ITEMS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { PlusCircle, Box } from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-64 h-screen border-r border-border bg-sidebar shrink-0 sticky top-0">
      <div className="h-14 flex items-center px-6 border-b border-border">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg text-primary">
          <Box className="w-5 h-5" />
          <span>Lumina Notes</span>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-4 px-3 flex flex-col gap-1">
        <Button className="w-full justify-start gap-2 mb-4" size="sm">
          <PlusCircle className="w-4 h-4" />
          New Note
        </Button>

        <div className="text-xs font-semibold text-muted-foreground px-3 mb-2 mt-2 uppercase tracking-wider">
          Menu
        </div>

        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.url || (item.url !== "/" && pathname.startsWith(item.url.split("?")[0]));
          
          return (
            <Link
              key={item.url}
              href={item.url}
              className={cn(
                "relative flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                isActive ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 bg-primary/10 rounded-md"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <item.icon className="w-4 h-4 relative z-10" />
              <span className="relative z-10">{item.title}</span>
            </Link>
          );
        })}
      </div>
      
      <div className="p-4 border-t border-border">
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-4 rounded-lg border border-primary/20">
          <h4 className="text-sm font-semibold mb-1 text-foreground">Pro Plan</h4>
          <p className="text-xs text-muted-foreground mb-3">Get unlimited AI credits and features.</p>
          <Button variant="default" size="sm" className="w-full text-xs">
            Upgrade
          </Button>
        </div>
      </div>
    </aside>
  );
}
