import React from "react";
import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  ArrowRightLeft, 
  Send, 
  Share2, 
  History, 
  Network, 
  Settings, 
  HelpCircle 
} from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const [location] = useLocation();

  const sections = [
    {
      title: "Ops Studio",
      items: [
        { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
        { label: "Conversion Engine", href: "/conversion", icon: ArrowRightLeft },
        { label: "Deployment Prep", href: "/deployment", icon: Send },
        { label: "Propagation", href: "/propagation", icon: Share2, disabled: true },
      ]
    },
    {
      title: "Governance",
      items: [
        { label: "Audit Log", href: "/governance", icon: History },
        { label: "Object Model", href: "/object-model", icon: Network, disabled: true },
      ]
    },
    {
      title: "System",
      items: [
        { label: "Settings", href: "/settings", icon: Settings, disabled: true },
        { label: "Help", href: "/help", icon: HelpCircle, disabled: true },
      ]
    }
  ];

  return (
    <aside className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 w-[48px] lg:w-[240px] border-r border-border bg-background z-30 transition-all duration-300 hover:w-[240px] group overflow-hidden">
      <div className="h-16 flex items-center px-4 border-b border-border whitespace-nowrap">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-primary-foreground font-bold text-xs shrink-0">
            O
          </div>
          <span className="font-sans font-semibold uppercase tracking-widest text-[13px] opacity-0 lg:opacity-100 group-hover:opacity-100 transition-opacity">
            Ops Studio
          </span>
        </div>
      </div>

      <div className="flex-1 py-6 flex flex-col gap-8 overflow-y-auto hide-scrollbar">
        {sections.map((section, sIdx) => (
          <div key={sIdx} className="flex flex-col">
            <h3 className="px-4 text-[11px] font-semibold text-foreground-tertiary uppercase tracking-wider mb-2 opacity-0 lg:opacity-100 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {section.title}
            </h3>
            <nav className="flex flex-col gap-1 px-2">
              {section.items.map((item, iIdx) => {
                const isActive = location === item.href;
                const Icon = item.icon;
                
                return item.disabled ? (
                  <div
                    key={iIdx}
                    className="flex items-center h-10 px-2 gap-3 text-foreground-tertiary opacity-60 cursor-not-allowed rounded-[8px]"
                    title="Not available in demo"
                  >
                    <Icon size={18} className="shrink-0" />
                    <span className="font-medium text-[14px] opacity-0 lg:opacity-100 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {item.label}
                    </span>
                  </div>
                ) : (
                  <Link
                    key={iIdx}
                    href={item.href}
                    className={cn(
                      "flex items-center h-10 px-2 gap-3 rounded-[8px] transition-colors relative",
                      isActive 
                        ? "text-foreground bg-accent" 
                        : "text-foreground-secondary hover:bg-accent hover:text-foreground"
                    )}
                  >
                    {isActive && (
                      <motion-indicator className="absolute left-0 top-1 bottom-1 w-1 bg-accent-blue rounded-r-full animate-in slide-in-from-left-1 duration-200" />
                    )}
                    <Icon size={18} className={cn("shrink-0", isActive && "text-accent-blue")} />
                    <span className="font-medium text-[14px] opacity-0 lg:opacity-100 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>
        ))}
      </div>
      
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-accent-blue/10 text-accent-blue flex items-center justify-center font-bold text-sm shrink-0">
            DU
          </div>
          <div className="flex flex-col opacity-0 lg:opacity-100 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            <span className="text-[13px] font-semibold">Demo User</span>
            <span className="text-[11px] text-foreground-tertiary">Ops Manager</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
