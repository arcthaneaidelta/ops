import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div 
      className={cn(
        "rounded-[10px] bg-foreground/5 relative overflow-hidden",
        "before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.5s_infinite]",
        "before:bg-gradient-to-r before:from-transparent before:via-foreground/5 before:to-transparent",
        className
      )} 
    />
  );
}

export function useSkeletonLoader(delayMs = 600) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, delayMs);
    
    return () => clearTimeout(timer);
  }, [delayMs]);

  return isLoading;
}

export function PageSkeleton() {
  return (
    <div className="w-full h-full p-4 md:p-8 animate-in fade-in duration-300">
      <div className="max-w-[1280px] mx-auto space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <SkeletonBlock className="h-8 w-48" />
          <SkeletonBlock className="h-4 w-96" />
        </div>
        
        {/* Stats or top cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <SkeletonBlock className="h-32 rounded-2xl" />
          <SkeletonBlock className="h-32 rounded-2xl" />
          <SkeletonBlock className="h-32 rounded-2xl" />
          <SkeletonBlock className="h-32 rounded-2xl" />
        </div>
        
        {/* Main content area */}
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1 space-y-4">
            <SkeletonBlock className="h-8 w-32" />
            <SkeletonBlock className="h-[400px] rounded-2xl" />
          </div>
          <div className="w-full md:w-80 space-y-4">
            <SkeletonBlock className="h-8 w-32" />
            <SkeletonBlock className="h-16 rounded-xl" />
            <SkeletonBlock className="h-16 rounded-xl" />
            <SkeletonBlock className="h-16 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
