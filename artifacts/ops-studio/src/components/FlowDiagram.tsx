import React, { useEffect, useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { motion } from "framer-motion";
import { FileText, BrainCircuit, Box, FileOutput, ShieldCheck, CheckCircle2, Send, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function FlowDiagram() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });
  
  const nodes = [
    { id: "1", label: "Operational Intent", icon: FileText, delay: 0 },
    { id: "2", label: "AI Structuring", icon: BrainCircuit, delay: 0.1 },
    { id: "3", label: "Normalization", icon: Box, delay: 0.2 },
    { id: "4", label: "Draft Template", icon: FileOutput, delay: 0.3 },
    { id: "5", label: "Human Review", icon: ShieldCheck, delay: 0.4, isGovernance: true },
    { id: "6", label: "Approved", icon: CheckCircle2, delay: 0.5 },
    { id: "7", label: "Deployment Prep", icon: Send, delay: 0.6 },
    { id: "8", label: "Portfolio Propagation", icon: Share2, delay: 0.7 },
  ];

  return (
    <div ref={ref} className="w-full py-12 overflow-hidden flex justify-center">
      {/* Desktop Horizontal Flow */}
      <div className="hidden lg:flex items-center relative w-full justify-between max-w-5xl">
        {/* Background connector line */}
        <div className="absolute left-[50px] right-[50px] top-1/2 -translate-y-1/2 h-[2px] bg-border z-0" />
        
        {/* Animated connector line */}
        <motion.div 
          className="absolute left-[50px] top-1/2 -translate-y-1/2 h-[2px] bg-accent-blue z-0 origin-left"
          initial={{ scaleX: 0 }}
          animate={isVisible ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut", delay: 0.1 }}
          style={{ right: '50px' }}
        />

        {nodes.map((node) => (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={isVisible ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 10 }}
            transition={{ duration: 0.4, delay: node.delay, ease: "easeOut" }}
            className="relative z-10 flex flex-col items-center gap-3 group"
          >
            <div className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center card-shadow transition-transform duration-200 group-hover:-translate-y-1",
              node.isGovernance ? "bg-accent-blue text-white" : "bg-card border border-border text-foreground"
            )}>
              <node.icon size={20} />
            </div>
            <span className="text-[11px] font-medium text-center leading-tight max-w-[80px]">
              {node.label}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Mobile/Tablet Vertical Flow */}
      <div className="flex lg:hidden flex-col items-center relative gap-6">
        <div className="absolute top-[20px] bottom-[20px] left-1/2 -translate-x-1/2 w-[2px] bg-border z-0" />
        
        <motion.div 
          className="absolute top-[20px] left-1/2 -translate-x-1/2 w-[2px] bg-accent-blue z-0 origin-top"
          initial={{ scaleY: 0 }}
          animate={isVisible ? { scaleY: 1 } : { scaleY: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut", delay: 0.1 }}
          style={{ bottom: '20px' }}
        />

        {nodes.map((node) => (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, scale: 0.8, x: -10 }}
            animate={isVisible ? { opacity: 1, scale: 1, x: 0 } : { opacity: 0, scale: 0.8, x: -10 }}
            transition={{ duration: 0.4, delay: node.delay, ease: "easeOut" }}
            className="relative z-10 flex items-center gap-4 bg-background px-4 py-2 w-full max-w-[240px]"
          >
            <div className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center card-shadow shrink-0",
              node.isGovernance ? "bg-accent-blue text-white" : "bg-card border border-border text-foreground"
            )}>
              <node.icon size={18} />
            </div>
            <span className="text-[13px] font-medium leading-tight">
              {node.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
