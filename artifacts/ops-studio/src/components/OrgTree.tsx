import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface OrgTreeNodeProps {
  label: string;
  isIncluded?: boolean;
  isExcluded?: boolean;
  children?: React.ReactNode;
  isRoot?: boolean;
}

export function OrgTreeNode({ label, isIncluded = false, isExcluded = false, children, isRoot = false }: OrgTreeNodeProps) {
  const [toggled, setToggled] = useState(isIncluded);
  
  // For the demo, clicking a node toggles its included state visually
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isRoot) {
      setToggled(!toggled);
    }
  };

  const active = isRoot ? true : (isExcluded ? false : toggled);
  
  return (
    <div className="relative pl-6 py-1.5 first:pt-0 last:pb-0">
      {/* Vertical connection line to parent */}
      {!isRoot && (
        <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-border" />
      )}
      
      {/* Horizontal connection line to this node */}
      {!isRoot && (
        <div className="absolute left-0 top-[20px] w-6 h-[1px] bg-border" />
      )}

      {/* Node Content */}
      <div 
        onClick={handleClick}
        className={cn(
          "inline-flex items-center px-3 py-1.5 rounded-[10px] border transition-all cursor-pointer group text-[13px] font-medium",
          isRoot ? "border-foreground bg-foreground/5" : "border-border bg-card hover:border-foreground/30",
          active && !isRoot && "border-l-[3px] border-l-accent-teal pl-2.5",
          isExcluded && "opacity-50 line-through bg-transparent border-dashed cursor-not-allowed"
        )}
        title={!isRoot && !isExcluded ? "Click to include/exclude" : undefined}
      >
        {label}
      </div>

      {/* Children Container */}
      {children && (
        <div className="mt-2 ml-4">
          {children}
        </div>
      )}
    </div>
  );
}

export function OrgTree() {
  return (
    <div className="overflow-x-auto pb-4">
      <div className="min-w-[400px]">
        <OrgTreeNode label="Portfolio (Root)" isRoot>
          <OrgTreeNode label="Property A — Grand Hotel Downtown" isIncluded>
            <OrgTreeNode label="Department: Housekeeping" isIncluded />
            <OrgTreeNode label="Department: Maintenance" isIncluded />
            <OrgTreeNode label="Department: F&B" isIncluded />
          </OrgTreeNode>
          <OrgTreeNode label="Property B — Harbor Suites" isIncluded>
            <OrgTreeNode label="Department: Housekeeping" isIncluded />
          </OrgTreeNode>
          <OrgTreeNode label="Property C — Airport Inn" isExcluded />
        </OrgTreeNode>
      </div>
    </div>
  );
}
