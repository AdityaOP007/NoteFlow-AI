"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from "@/components/ui/sheet";
import { Menu, PlusCircle, Box } from "lucide-react";
import { cn } from "@/lib/utils";

export function MobileDrawer() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  // Close drawer on route change
  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger 
        render={
          <Button variant="ghost" size="icon" className="md:hidden" />
        }
      >
        <Menu className="h-5 w-5" />
        <span className="sr-only">Toggle navigation menu</span>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 p-0 flex flex-col bg-sidebar border-r-0">
        <SheetHeader className="p-4 text-left border-b border-border">
          <SheetTitle className="flex items-center gap-2 font-bold text-lg text-primary">
            <Box className="w-5 h-5" />
            <span>Lumina Notes</span>
          </SheetTitle>
        </SheetHeader>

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
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                  isActive ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.title}</span>
              </Link>
            );
          })}
        </div>
        
        <div className="p-4 border-t border-border">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-4 rounded-lg border border-primary/20">
            <h4 className="text-sm font-semibold mb-1 text-foreground">Pro Plan</h4>
            <p className="text-xs text-muted-foreground mb-3">Get unlimited AI credits.</p>
            <Button variant="default" size="sm" className="w-full text-xs">
              Upgrade
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
