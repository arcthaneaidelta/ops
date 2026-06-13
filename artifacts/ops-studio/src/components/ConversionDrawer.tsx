import React from "react";
import { Drawer } from "vaul";
import { X, ArrowRight, Activity, Calendar, User, FileText, FileUp, Sparkles, CheckCircle2 } from "lucide-react";
import { Conversion } from "@/data";
import { StatusBadge } from "./StatusBadge";
import { Link } from "wouter";

interface ConversionDrawerProps {
  conversion: Conversion | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ConversionDrawer({ conversion, isOpen, onClose }: ConversionDrawerProps) {
  if (!conversion) return null;

  const content = (
    <div className="flex flex-col h-full bg-card">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h2 className="font-semibold text-[16px]">Conversion Details</h2>
        <button onClick={onClose} className="p-2 hover:bg-foreground/5 rounded-full transition-colors">
          <X size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[12px] font-medium text-foreground-secondary uppercase tracking-wider">{conversion.type}</span>
            {conversion.status === "ai-assisted" && (
              <span className="flex items-center gap-1 text-[11px] text-accent-purple font-semibold uppercase tracking-wider bg-accent-purple/10 px-2 py-0.5 rounded-[4px]">
                <Sparkles size={12} /> AI-Assisted
              </span>
            )}
          </div>
          <h3 className="text-[20px] font-semibold leading-tight">{conversion.name}</h3>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-[12px] text-foreground-tertiary uppercase tracking-wider">Status</span>
            <div><StatusBadge status={conversion.status} /></div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[12px] text-foreground-tertiary uppercase tracking-wider">Source</span>
            <div className="flex items-center gap-1.5 text-[14px]">
              {conversion.source.includes("PDF") && <FileText size={14} className="text-foreground-secondary" />}
              {conversion.source.includes("Spreadsheet") && <FileUp size={14} className="text-foreground-secondary" />}
              <span className="font-medium">{conversion.source}</span>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[12px] text-foreground-tertiary uppercase tracking-wider">Last Updated</span>
            <div className="flex items-center gap-1.5 text-[14px]">
              <Calendar size={14} className="text-foreground-secondary" />
              <span className="font-medium">{conversion.lastUpdated}</span>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[12px] text-foreground-tertiary uppercase tracking-wider">Actor</span>
            <div className="flex items-center gap-1.5 text-[14px]">
              <User size={14} className="text-foreground-secondary" />
              <span className="font-medium">Demo User</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <span className="text-[12px] text-foreground-tertiary uppercase tracking-wider">Description</span>
          <p className="text-[14px] text-foreground-secondary leading-relaxed">
            This operational structure was parsed from the source {conversion.source} and normalized into the {conversion.type} schema. 
            All extracted fields have been mapped to their appropriate governance types.
          </p>
        </div>

        <div className="space-y-2 pt-4 border-t border-border">
          <span className="text-[12px] text-foreground-tertiary uppercase tracking-wider">Governance Checks</span>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[13px]">
              <CheckCircle2 size={16} className="text-accent-teal" />
              <span>Schema validation passed</span>
            </div>
            <div className="flex items-center gap-2 text-[13px]">
              <CheckCircle2 size={16} className="text-accent-teal" />
              <span>Data classification complete</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-border flex flex-col gap-2">
        <Link 
          href="/conversion" 
          className="w-full flex items-center justify-center h-10 bg-primary text-primary-foreground font-medium rounded-[8px] hover:bg-primary/90 transition-colors"
        >
          Open in Conversion Engine
        </Link>
        <Link 
          href="/deployment" 
          className="w-full flex items-center justify-center h-10 border border-border bg-card text-foreground font-medium rounded-[8px] hover:bg-foreground/5 transition-colors"
        >
          View in Deployment Prep
        </Link>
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
        style={{ top: '0' }}
      >
        {content}
      </div>
    </>
  );
}
