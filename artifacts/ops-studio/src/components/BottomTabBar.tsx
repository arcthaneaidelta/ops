import React from "react";
import { Link, useLocation } from "wouter";
import { LayoutDashboard, ArrowRightLeft, Send, History } from "lucide-react";
import { cn } from "@/lib/utils";

export function BottomTabBar() {
  const [location] = useLocation();

  const tabs = [
    { label: "Home", href: "/dashboard", icon: LayoutDashboard },
    { label: "Convert", href: "/conversion", icon: ArrowRightLeft },
    { label: "Deploy", href: "/deployment", icon: Send },
    { label: "Audit", href: "/governance", icon: History },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-background border-t border-border z-40 flex items-center justify-around px-2 pb-safe">
      {tabs.map((tab) => {
        const isActive = location === tab.href;
        const Icon = tab.icon;
        
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={cn(
              "flex flex-col items-center justify-center w-full h-full gap-1 transition-colors",
              isActive ? "text-accent-blue" : "text-foreground-tertiary"
            )}
          >
            <Icon size={20} className={cn(isActive && "fill-accent-blue/10")} />
            <span className="text-[10px] font-medium">{tab.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
