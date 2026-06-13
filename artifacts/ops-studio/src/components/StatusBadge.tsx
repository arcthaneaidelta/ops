import React from "react";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "draft" | "under-review" | "approved" | "published" | "ai-assisted" | "flagged" | "locked";
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const baseClasses = "inline-flex items-center px-2.5 py-[5px] rounded-[6px] font-sans text-[11px] font-semibold uppercase tracking-wider leading-none";
  
  const variants = {
    "draft": "bg-accent-amber/15 text-accent-amber",
    "under-review": "bg-accent-blue/15 text-accent-blue",
    "approved": "bg-accent-teal/15 text-accent-teal relative",
    "published": "bg-primary text-primary-foreground",
    "ai-assisted": "bg-accent-purple/15 text-accent-purple",
    "flagged": "bg-accent-terracotta/15 text-accent-terracotta",
    "locked": "border border-foreground text-foreground bg-transparent"
  };

  const labels = {
    "draft": "Draft",
    "under-review": "Under Review",
    "approved": "Approved",
    "published": "Published",
    "ai-assisted": "✦ AI-Assisted",
    "flagged": "⚠ Flagged",
    "locked": "🔒 Locked"
  };

  const isPulsing = status === "approved" || status === "under-review";

  return (
    <span className={cn(baseClasses, variants[status], className)} data-testid={`badge-${status}`}>
      {isPulsing && (
        <span className="w-1.5 h-1.5 rounded-full mr-1.5 animate-[pulse_2.5s_infinite] bg-current opacity-75" />
      )}
      {labels[status]}
    </span>
  );
}
