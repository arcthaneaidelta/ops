import React, { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { StatusBadge } from "@/components/StatusBadge";
import { ConversionDrawer } from "@/components/ConversionDrawer";
import { useSkeletonLoader, PageSkeleton } from "@/components/SkeletonBlock";
import { stats, conversions, objectTypeCounts, Conversion } from "@/data";
import { 
  Plus, 
  MessageSquare, 
  Upload, 
  Table2, 
  Clipboard, 
  Send,
  AlertTriangle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function Dashboard() {
  const isLoading = useSkeletonLoader(600);
  const [selectedConversion, setSelectedConversion] = useState<Conversion | null>(null);
  const { ref: chartRef, isVisible: chartVisible } = useScrollAnimation({ threshold: 0.5 });

  if (isLoading) {
    return <AppLayout><PageSkeleton /></AppLayout>;
  }

  return (
    <AppLayout>
      <AnimatePresence mode="wait">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.32, ease: "easeOut" }}
          className="space-y-10"
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-[22px] font-semibold leading-tight mb-1">Ops Studio</h1>
              <p className="text-[13px] text-foreground-secondary">Operational Conversion & Deployment Architecture</p>
            </div>
            <Link 
              href="/conversion"
              className="inline-flex items-center justify-center gap-2 h-10 px-4 bg-accent-blue text-white font-medium rounded-[8px] hover:bg-accent-blue/90 transition-colors shrink-0"
            >
              <Plus size={16} /> New Conversion
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Active Conversions", value: stats.activeConversions, color: "border-accent-blue" },
              { label: "Pending Review", value: stats.pendingReview, color: "border-accent-amber" },
              { label: "Approved This Week", value: stats.approvedThisWeek, color: "border-accent-teal" },
              { label: "Governance Flags", value: stats.governanceFlags, color: "border-accent-terracotta" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.34, delay: idx * 0.08, ease: "easeOut" }}
                className={cn(
                  "bg-card p-5 rounded-[16px] border border-border border-l-4 hover:card-shadow transition-all duration-200",
                  stat.color
                )}
              >
                <div className="font-mono text-[36px] font-medium leading-none mb-2">{stat.value}</div>
                <div className="text-[12px] font-medium text-foreground-tertiary uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Main Layout */}
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Left Column (Tables & Charts) */}
            <div className="flex-1 space-y-10 min-w-0">
              
              {/* Alert Banner */}
              {stats.governanceFlags > 0 && (
                <div className="flex items-center justify-between p-4 bg-accent-amber/10 border border-accent-amber/20 rounded-[10px]">
                  <div className="flex items-center gap-3">
                    <AlertTriangle size={18} className="text-accent-amber" />
                    <span className="text-[14px] font-medium text-accent-amber">
                      {stats.governanceFlags} conversion requires governance review before deployment can proceed.
                    </span>
                  </div>
                  <Link href="/governance" className="text-[13px] font-semibold text-accent-amber hover:underline whitespace-nowrap ml-4">
                    Review Now
                  </Link>
                </div>
              )}

              {/* Conversions Table */}
              <div className="space-y-4">
                <h2 className="text-[12px] font-semibold text-foreground-tertiary uppercase tracking-wider">Recent Conversions</h2>
                
                <div className="bg-card border border-border rounded-[16px] overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-[14px]">
                      <thead className="bg-background-secondary text-[12px] font-medium text-foreground-tertiary uppercase tracking-wider">
                        <tr>
                          <th className="px-5 py-4 whitespace-nowrap">Name</th>
                          <th className="px-5 py-4 whitespace-nowrap">Type</th>
                          <th className="px-5 py-4 whitespace-nowrap">Source</th>
                          <th className="px-5 py-4 whitespace-nowrap">Status</th>
                          <th className="px-5 py-4 whitespace-nowrap">Last Updated</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {conversions.map((conv) => (
                          <tr 
                            key={conv.id}
                            onClick={() => setSelectedConversion(conv)}
                            className={cn(
                              "group hover:bg-background-secondary cursor-pointer transition-colors duration-150",
                              selectedConversion?.id === conv.id ? "bg-background-secondary relative" : ""
                            )}
                          >
                            <td className="px-5 py-4 font-medium relative">
                              {selectedConversion?.id === conv.id && (
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent-blue" />
                              )}
                              {conv.name}
                            </td>
                            <td className="px-5 py-4 text-foreground-secondary whitespace-nowrap">{conv.type}</td>
                            <td className="px-5 py-4 text-foreground-secondary whitespace-nowrap">{conv.source}</td>
                            <td className="px-5 py-4 whitespace-nowrap"><StatusBadge status={conv.status} /></td>
                            <td className="px-5 py-4 text-foreground-tertiary font-mono text-[12px] whitespace-nowrap">{conv.lastUpdated}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Chart */}
              <div className="space-y-6" ref={chartRef}>
                <h2 className="text-[12px] font-semibold text-foreground-tertiary uppercase tracking-wider">Operational Object Types</h2>
                <div className="space-y-4">
                  {objectTypeCounts.map((item, idx) => (
                    <div key={item.type} className="flex items-center gap-4">
                      <div className="w-[140px] text-[13px] font-medium text-foreground-secondary shrink-0">{item.type}</div>
                      <div className="flex-1 h-[8px] bg-background-secondary rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-accent-blue rounded-full"
                          initial={{ width: 0 }}
                          animate={chartVisible ? { width: `${item.percent}%` } : { width: 0 }}
                          transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </div>
                      <div className="w-8 font-mono text-[13px] text-right shrink-0">{item.count}</div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column (Quick Actions) */}
            <div className="w-full lg:w-[280px] shrink-0 space-y-4">
              <h2 className="text-[12px] font-semibold text-foreground-tertiary uppercase tracking-wider">Quick Actions</h2>
              
              <div className="flex flex-col gap-2">
                <Link href="/conversion" className="flex items-center gap-3 w-full p-4 rounded-[12px] bg-card border border-border hover:bg-background-secondary transition-colors text-left group">
                  <div className="w-8 h-8 rounded-[8px] bg-accent-blue/10 text-accent-blue flex items-center justify-center shrink-0">
                    <MessageSquare size={16} />
                  </div>
                  <span className="text-[14px] font-medium group-hover:text-accent-blue transition-colors">New Conversational Draft</span>
                </Link>
                
                <Link href="/conversion" className="flex items-center gap-3 w-full p-4 rounded-[12px] bg-card border border-border hover:bg-background-secondary transition-colors text-left group">
                  <div className="w-8 h-8 rounded-[8px] bg-foreground/5 text-foreground flex items-center justify-center shrink-0">
                    <Upload size={16} />
                  </div>
                  <span className="text-[14px] font-medium">Upload SOP / Document</span>
                </Link>
                
                <Link href="/conversion" className="flex items-center gap-3 w-full p-4 rounded-[12px] bg-card border border-border hover:bg-background-secondary transition-colors text-left group">
                  <div className="w-8 h-8 rounded-[8px] bg-foreground/5 text-foreground flex items-center justify-center shrink-0">
                    <Table2 size={16} />
                  </div>
                  <span className="text-[14px] font-medium">Import Spreadsheet</span>
                </Link>
                
                <Link href="/conversion" className="flex items-center gap-3 w-full p-4 rounded-[12px] bg-card border border-border hover:bg-background-secondary transition-colors text-left group">
                  <div className="w-8 h-8 rounded-[8px] bg-foreground/5 text-foreground flex items-center justify-center shrink-0">
                    <Clipboard size={16} />
                  </div>
                  <span className="text-[14px] font-medium">Paste Standards</span>
                </Link>
                
                <Link href="/deployment" className="flex items-center gap-3 w-full p-4 rounded-[12px] bg-card border border-border hover:bg-background-secondary transition-colors text-left group mt-4">
                  <div className="w-8 h-8 rounded-[8px] bg-accent-teal/10 text-accent-teal flex items-center justify-center shrink-0">
                    <Send size={16} />
                  </div>
                  <span className="text-[14px] font-medium group-hover:text-accent-teal transition-colors">View Deployment Queue</span>
                </Link>
              </div>
            </div>

          </div>
        </motion.div>
      </AnimatePresence>

      <ConversionDrawer 
        conversion={selectedConversion} 
        isOpen={!!selectedConversion} 
        onClose={() => setSelectedConversion(null)} 
      />
    </AppLayout>
  );
}
