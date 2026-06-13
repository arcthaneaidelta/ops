import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { useSkeletonLoader, PageSkeleton } from "@/components/SkeletonBlock";
import { StatusBadge } from "@/components/StatusBadge";
import { DeploymentPanel } from "@/components/DeploymentPanel";
import { OrgTree } from "@/components/OrgTree";
import { deploymentQueue, DeploymentQueueItem } from "@/data";
import { cn } from "@/lib/utils";

export default function DeploymentPrep() {
  const isLoading = useSkeletonLoader(500);
  const [selectedItem, setSelectedItem] = useState<DeploymentQueueItem | null>(null);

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
          className="space-y-10 max-w-5xl mx-auto"
        >
          {/* Header */}
          <div>
            <h1 className="text-[22px] font-semibold leading-tight mb-1">Deployment Preparation</h1>
            <p className="text-[14px] text-foreground-secondary mb-2">Prepare approved operational structures for governed deployment.</p>
            <p className="text-[13px] text-foreground-tertiary font-medium bg-foreground/5 inline-block px-3 py-1 rounded-[6px]">
              Ops Studio prepares — humans authorize. No autonomous deployment.
            </p>
          </div>

          {/* Deployment Queue Table */}
          <div className="space-y-4">
            <h2 className="text-[12px] font-semibold text-foreground-tertiary uppercase tracking-wider">Deployment Queue</h2>
            
            <div className="bg-card border border-border rounded-[16px] overflow-hidden card-shadow">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[14px]">
                  <thead className="bg-background-secondary text-[12px] font-medium text-foreground-tertiary uppercase tracking-wider">
                    <tr>
                      <th className="px-5 py-4 whitespace-nowrap">Template Name</th>
                      <th className="px-5 py-4 whitespace-nowrap">Type</th>
                      <th className="px-5 py-4 whitespace-nowrap">Deployment Target</th>
                      <th className="px-5 py-4 whitespace-nowrap">Targeting Scope</th>
                      <th className="px-5 py-4 whitespace-nowrap">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {deploymentQueue.map((item) => (
                      <tr 
                        key={item.id}
                        onClick={() => setSelectedItem(item)}
                        className={cn(
                          "group hover:bg-background-secondary cursor-pointer transition-colors duration-150",
                          selectedItem?.id === item.id ? "bg-background-secondary relative" : ""
                        )}
                      >
                        <td className="px-5 py-4 font-medium relative">
                          {selectedItem?.id === item.id && (
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent-blue" />
                          )}
                          {item.name}
                        </td>
                        <td className="px-5 py-4 text-foreground-secondary whitespace-nowrap">{item.type}</td>
                        <td className="px-5 py-4 text-foreground-secondary whitespace-nowrap">{item.target}</td>
                        <td className="px-5 py-4 text-foreground-secondary whitespace-nowrap">{item.scope}</td>
                        <td className="px-5 py-4 whitespace-nowrap"><StatusBadge status={item.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Scope Preview */}
          <div className="space-y-4">
            <h2 className="text-[12px] font-semibold text-foreground-tertiary uppercase tracking-wider">Propagation Scope Preview</h2>
            <div className="bg-card border border-border p-6 rounded-[16px] card-shadow">
              <p className="text-[13px] text-foreground-secondary mb-6 max-w-2xl">
                This visualizer demonstrates how targeting rules resolve across the portfolio organization tree. Nodes marked in teal are actively targeted by the current scope rules.
              </p>
              <div className="p-6 bg-background rounded-[10px] border border-border overflow-hidden">
                <OrgTree />
              </div>
            </div>
          </div>

        </motion.div>
      </AnimatePresence>

      <DeploymentPanel 
        item={selectedItem} 
        isOpen={!!selectedItem} 
        onClose={() => setSelectedItem(null)} 
      />
    </AppLayout>
  );
}
