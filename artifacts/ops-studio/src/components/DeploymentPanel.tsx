import React, { useState, useEffect } from "react";
import { Drawer } from "vaul";
import { X, Lock, CheckCircle2, AlertTriangle, Send } from "lucide-react";
import { DeploymentQueueItem } from "@/data";
import { StatusBadge } from "./StatusBadge";
import { cn } from "@/lib/utils";

interface DeploymentPanelProps {
  item: DeploymentQueueItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function DeploymentPanel({ item, isOpen, onClose }: DeploymentPanelProps) {
  const [checks, setChecks] = useState<number>(0);

  useEffect(() => {
    if (isOpen) {
      setChecks(0);
      const timer1 = setTimeout(() => setChecks(1), 300);
      const timer2 = setTimeout(() => setChecks(2), 450);
      const timer3 = setTimeout(() => setChecks(3), 600);
      const timer4 = setTimeout(() => setChecks(4), 750);
      const timer5 = setTimeout(() => setChecks(5), 900);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
        clearTimeout(timer4);
        clearTimeout(timer5);
      };
    }
  }, [isOpen]);

  if (!item) return null;

  const content = (
    <div className="flex flex-col h-full bg-card">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h2 className="font-semibold text-[16px]">Deployment Details</h2>
        <button onClick={onClose} className="p-2 hover:bg-foreground/5 rounded-full transition-colors">
          <X size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[12px] font-medium text-foreground-secondary uppercase tracking-wider">{item.type}</span>
          </div>
          <h3 className="text-[20px] font-semibold leading-tight mb-3">{item.name}</h3>
          <StatusBadge status={item.status} />
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[12px] text-foreground-tertiary uppercase tracking-wider font-semibold">Deployment Target</label>
            <div className="w-full h-10 px-3 flex items-center border border-border rounded-[8px] bg-background text-[14px]">
              {item.target}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[12px] text-foreground-tertiary uppercase tracking-wider font-semibold">Targeting Scope</label>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <div className={cn("w-4 h-4 rounded-full border flex items-center justify-center", item.scope === "Portfolio-wide" ? "border-accent-blue" : "border-border")}>
                  {item.scope === "Portfolio-wide" && <div className="w-2 h-2 rounded-full bg-accent-blue" />}
                </div>
                <span className="text-[14px]">Portfolio-wide</span>
              </div>
              <div className="flex items-center gap-3">
                <div className={cn("w-4 h-4 rounded-full border flex items-center justify-center", item.scope === "Multi-property" ? "border-accent-blue" : "border-border")}>
                  {item.scope === "Multi-property" && <div className="w-2 h-2 rounded-full bg-accent-blue" />}
                </div>
                <span className="text-[14px]">Multi-property</span>
              </div>
              <div className="flex items-center gap-3">
                <div className={cn("w-4 h-4 rounded-full border flex items-center justify-center", item.scope.includes("Dept") ? "border-accent-blue" : "border-border")}>
                  {item.scope.includes("Dept") && <div className="w-2 h-2 rounded-full bg-accent-blue" />}
                </div>
                <span className="text-[14px]">Department-specific</span>
              </div>
            </div>
            {item.scope.includes("Dept") && (
              <div className="w-full h-10 px-3 mt-2 flex items-center border border-border rounded-[8px] bg-background text-[14px]">
                {item.scope.split(": ")[1]}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-[12px] text-foreground-tertiary uppercase tracking-wider font-semibold">Recurrence</label>
            <div className="w-full h-10 px-3 flex items-center border border-border rounded-[8px] bg-background text-[14px]">
              {item.type.includes("Recurring") || item.type.includes("PM") ? "Weekly" : "One-time"}
            </div>
            <p className="text-[12px] text-foreground-tertiary">Recurrence behaviors are prepared here. Activation requires explicit authorization.</p>
          </div>
        </div>

        <div className="space-y-3 pt-6 border-t border-border">
          <label className="text-[12px] text-foreground-tertiary uppercase tracking-wider font-semibold">Governance Checklist</label>
          <div className="space-y-3">
            <div className={cn("flex items-center gap-3 text-[14px] transition-opacity duration-300", checks >= 1 ? "opacity-100" : "opacity-0")}>
              <CheckCircle2 size={18} className="text-accent-teal shrink-0" />
              <span>Schema validated</span>
            </div>
            <div className={cn("flex items-center gap-3 text-[14px] transition-opacity duration-300", checks >= 2 ? "opacity-100" : "opacity-0")}>
              <CheckCircle2 size={18} className="text-accent-teal shrink-0" />
              <span>Governance lifecycle compatible</span>
            </div>
            <div className={cn("flex items-center gap-3 text-[14px] transition-opacity duration-300", checks >= 3 ? "opacity-100" : "opacity-0")}>
              <CheckCircle2 size={18} className="text-accent-teal shrink-0" />
              <span>Mobile execution compatible</span>
            </div>
            <div className={cn("flex items-center gap-3 text-[14px] transition-opacity duration-300", checks >= 4 ? "opacity-100" : "opacity-0")}>
              <CheckCircle2 size={18} className="text-accent-teal shrink-0" />
              <span>Tenant isolation verified</span>
            </div>
            <div className={cn("flex items-center gap-3 text-[14px] transition-opacity duration-300", checks >= 5 ? "opacity-100" : "opacity-0")}>
              <AlertTriangle size={18} className="text-accent-amber shrink-0" />
              <span className="text-accent-amber font-medium">Deployment authorization pending</span>
            </div>
          </div>
        </div>

        <div className="p-3 border border-foreground bg-foreground/5 rounded-[8px] flex gap-3">
          <Lock size={16} className="text-foreground shrink-0 mt-0.5" />
          <p className="text-[12px] leading-relaxed font-medium">
            Deployment activation is prohibited without explicit written approval. This panel prepares deployment metadata only.
          </p>
        </div>
      </div>

      <div className="p-4 border-t border-border flex flex-col gap-2">
        <button 
          className="w-full flex items-center justify-center gap-2 h-10 bg-primary text-primary-foreground font-medium rounded-[8px] hover:bg-primary/90 transition-colors"
        >
          <Send size={16} /> Submit for Authorization
        </button>
        <button 
          onClick={onClose}
          className="w-full flex items-center justify-center h-10 border border-border bg-card text-foreground font-medium rounded-[8px] hover:bg-foreground/5 transition-colors"
        >
          Back to Queue
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Drawer */}
      <div className="md:hidden">
        <Drawer.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
          <Drawer.Portal>
            <Drawer.Overlay className="fixed inset-0 bg-black/40 z-50" />
            <Drawer.Content className="bg-card flex flex-col rounded-t-[22px] h-[90vh] mt-24 fixed bottom-0 left-0 right-0 z-50 outline-none">
              <div className="p-4 bg-card rounded-t-[22px] flex-1 overflow-hidden flex flex-col">
                <div className="mx-auto w-12 h-1.5 flex-shrink-0 rounded-full bg-border mb-4" />
                {content}
              </div>
            </Drawer.Content>
          </Drawer.Portal>
        </Drawer.Root>
      </div>

      {/* Desktop Side Panel */}
      <div 
        className={`hidden md:block fixed right-0 top-0 bottom-0 w-[420px] bg-card border-l border-border z-40 transform transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {content}
      </div>
    </>
  );
}
