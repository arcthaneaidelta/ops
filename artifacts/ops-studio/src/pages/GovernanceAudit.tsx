import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { useSkeletonLoader, PageSkeleton } from "@/components/SkeletonBlock";
import { auditLog, governanceRules, milestones } from "@/data";
import { ChevronRight, Sparkles, CheckCircle2, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function GovernanceAudit() {
  const isLoading = useSkeletonLoader(500);
  const [expandedAuditId, setExpandedAuditId] = useState<string | null>(null);
  const [expandedRuleId, setExpandedRuleId] = useState<string | null>("g1"); // first rule open by default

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
          className="space-y-12 max-w-5xl mx-auto"
        >
          {/* Header */}
          <div>
            <h1 className="text-[24px] font-semibold leading-tight mb-1">Governance & Audit</h1>
            <p className="text-[14px] text-foreground-secondary">Immutable audit trail for all operational conversion and deployment actions.</p>
          </div>

          {/* Audit Log Table */}
          <div className="space-y-4">
            <h2 className="text-[12px] font-semibold text-foreground-tertiary uppercase tracking-wider">Audit Log</h2>
            
            <div className="bg-card border border-border rounded-[16px] overflow-hidden card-shadow">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[14px]">
                  <thead className="bg-background-secondary text-[12px] font-medium text-foreground-tertiary uppercase tracking-wider">
                    <tr>
                      <th className="px-5 py-4 whitespace-nowrap">Timestamp</th>
                      <th className="px-5 py-4 whitespace-nowrap">Actor</th>
                      <th className="px-5 py-4 whitespace-nowrap">Action</th>
                      <th className="px-5 py-4 whitespace-nowrap">Object</th>
                      <th className="px-5 py-4 whitespace-nowrap">Result</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {auditLog.map((log) => (
                      <React.Fragment key={log.id}>
                        <tr 
                          onClick={() => setExpandedAuditId(expandedAuditId === log.id ? null : log.id)}
                          className={cn(
                            "group hover:bg-background-secondary cursor-pointer transition-colors duration-150",
                            expandedAuditId === log.id ? "bg-background-secondary" : ""
                          )}
                        >
                          <td className="px-5 py-4 font-mono text-[12px] text-foreground-secondary whitespace-nowrap">{log.timestamp}</td>
                          <td className="px-5 py-4 whitespace-nowrap">
                            {log.isAi ? (
                              <span className="flex items-center gap-1.5 text-accent-purple font-medium">
                                <Sparkles size={14} /> {log.actor}
                              </span>
                            ) : (
                              <span className="font-medium">{log.actor}</span>
                            )}
                          </td>
                          <td className="px-5 py-4 font-medium whitespace-nowrap">{log.action}</td>
                          <td className="px-5 py-4 text-foreground-secondary whitespace-nowrap">{log.object}</td>
                          <td className={cn(
                            "px-5 py-4 font-medium whitespace-nowrap",
                            log.result.includes("Flagged") || log.result.includes("Unsupported") ? "text-accent-amber" : 
                            log.result.includes("Created") || log.result.includes("Approved") || log.result.includes("Parsed") || log.result.includes("Published") ? "text-accent-teal" : 
                            "text-foreground"
                          )}>
                            {log.result}
                          </td>
                        </tr>
                        {/* Expandable Detail Row */}
                        {expandedAuditId === log.id && (
                          <tr>
                            <td colSpan={5} className="p-0 border-t-0">
                              <motion.div 
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden bg-background-secondary"
                              >
                                <div className="p-6 flex flex-col md:flex-row gap-8 text-[13px] border-l-4 border-l-border">
                                  <div className="flex-1 space-y-4">
                                    <div>
                                      <span className="text-foreground-tertiary uppercase tracking-wider text-[11px] font-semibold block mb-1">Action Details</span>
                                      <p className="text-foreground">{log.action} on {log.object} resulted in {log.result}.</p>
                                    </div>
                                    <div>
                                      <span className="text-foreground-tertiary uppercase tracking-wider text-[11px] font-semibold block mb-1">Governance Note</span>
                                      <p className="text-foreground-secondary">This action was logged securely and cannot be modified. Governance policy compliant.</p>
                                    </div>
                                  </div>
                                  <div className="md:w-64 space-y-4">
                                    <div>
                                      <span className="text-foreground-tertiary uppercase tracking-wider text-[11px] font-semibold block mb-1">Session / IP</span>
                                      <p className="font-mono text-foreground-secondary">192.168.1.104<br/>session_ab8f92c</p>
                                    </div>
                                    <div>
                                      <span className="text-foreground-tertiary uppercase tracking-wider text-[11px] font-semibold block mb-1">Object ID</span>
                                      <p className="font-mono text-foreground-secondary">obj_29f8c11</p>
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Active Governance Rules Accordion */}
          <div className="space-y-4">
            <h2 className="text-[12px] font-semibold text-foreground-tertiary uppercase tracking-wider">Active Governance Rules</h2>
            <div className="flex flex-col gap-3">
              {governanceRules.map((rule) => {
                const isOpen = expandedRuleId === rule.id;
                return (
                  <div 
                    key={rule.id} 
                    className="bg-card border border-border border-l-4 border-l-foreground rounded-[8px] overflow-hidden card-shadow"
                  >
                    <button 
                      onClick={() => setExpandedRuleId(isOpen ? null : rule.id)}
                      className="w-full flex items-center justify-between p-4 text-left hover:bg-background-secondary transition-colors"
                    >
                      <span className="font-semibold text-[15px]">{rule.title}</span>
                      <ChevronRight size={18} className={cn("text-foreground-tertiary transition-transform duration-200", isOpen && "rotate-90")} />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="p-4 pt-0 text-[14px] text-foreground-secondary leading-relaxed border-t border-border mt-1">
                            {rule.description}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Milestone Progress Tracker */}
          <div className="space-y-4 pb-8">
            <h2 className="text-[12px] font-semibold text-foreground-tertiary uppercase tracking-wider">Milestone Progress</h2>
            
            <div className="bg-card border border-border p-6 md:p-8 rounded-[16px] card-shadow overflow-x-auto">
              <div className="flex min-w-[800px] justify-between relative">
                {/* Connecting Line */}
                <div className="absolute top-4 left-[2%] right-[2%] h-[2px] bg-border z-0" />
                <div className="absolute top-4 left-[2%] right-[50%] h-[2px] bg-accent-teal z-0" />

                {milestones.map((m) => (
                  <div key={m.id} className="relative z-10 flex flex-col items-center w-[18%]">
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center bg-card border-[2px] shrink-0 mb-3",
                      m.status === "complete" ? "border-accent-teal text-accent-teal" : 
                      m.status === "in-progress" ? "border-accent-blue bg-accent-blue text-white shadow-[0_0_0_4px_rgba(42,79,124,0.15)] animate-[pulse_1.5s_infinite]" : 
                      "border-border text-foreground-tertiary"
                    )}>
                      {m.status === "complete" ? <CheckCircle2 size={18} /> : 
                       m.status === "in-progress" ? <span className="w-2.5 h-2.5 rounded-full bg-white" /> : 
                       <span className="font-mono text-[11px]">{m.id}</span>}
                    </div>
                    <div className="text-center">
                      <div className={cn(
                        "font-semibold text-[13px] leading-tight mb-1",
                        m.status === "upcoming" && "text-foreground-secondary"
                      )}>
                        {m.title}
                      </div>
                      <div className="text-[11px] font-mono text-foreground-tertiary">{m.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </motion.div>
      </AnimatePresence>
    </AppLayout>
  );
}
