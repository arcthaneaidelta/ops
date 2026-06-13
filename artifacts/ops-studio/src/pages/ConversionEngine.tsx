import React, { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { useSkeletonLoader, PageSkeleton } from "@/components/SkeletonBlock";
import { 
  MessageSquare, Upload, Clipboard, Table2, 
  ArrowRight, Sparkles, ChevronDown, ChevronRight, X, AlertTriangle, Check,
  BrainCircuit,
  CheckCircle2
} from "lucide-react";
import { cn } from "@/lib/utils";

type Method = "conversational" | "upload" | "paste" | "spreadsheet";

export default function ConversionEngine() {
  const isLoading = useSkeletonLoader(600);
  const [method, setMethod] = useState<Method>("conversational");
  const [prompt, setPrompt] = useState("");
  const [processing, setProcessing] = useState(false);
  const [draftReady, setDraftReady] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  // Processing simulation state
  const [statusStep, setStatusStep] = useState(0);
  const statusLines = [
    "Parsing operational intent...",
    "Detecting structure type: Incident Report",
    "Extracting actionable items...",
    "Applying normalization layer...",
    "Validating schema compatibility...",
    "Checking governance compatibility...",
    "Draft preview ready"
  ];

  const handleGenerate = () => {
    if (!prompt.trim() && method === "conversational") return;
    setProcessing(true);
    
    // Simulate processing steps
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setStatusStep(step);
      if (step >= statusLines.length) {
        clearInterval(interval);
        setTimeout(() => {
          setProcessing(false);
          setDraftReady(true);
        }, 500);
      }
    }, 400);
  };

  const handleConfirm = () => {
    setConfirmed(true);
  };

  if (isLoading) {
    return <AppLayout><PageSkeleton /></AppLayout>;
  }

  return (
    <AppLayout>
      <AnimatePresence mode="wait">
        {!confirmed ? (
          <motion.div
            key="input-stage"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.32, ease: "easeOut" }}
            className="max-w-4xl mx-auto space-y-8"
          >
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 text-[13px] text-foreground-tertiary mb-2">
                <Link href="/dashboard" className="hover:text-foreground transition-colors">Ops Studio</Link>
                <ChevronRight size={14} />
                <span>Conversion Engine</span>
              </div>
              <h1 className="text-[24px] font-semibold leading-tight mb-1">Conversion Engine</h1>
              <p className="text-[14px] text-foreground-secondary">Transform operational intent into governed, deployment-compatible structures.</p>
            </div>

            {!processing && !draftReady && (
              <>
                {/* Method Selector Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { id: "conversational", icon: MessageSquare, title: "Describe what you want to create", sub: "Natural language to structured operational object" },
                    { id: "upload", icon: Upload, title: "Upload SOP, PDF, or DOCX", sub: "AI parses and extracts operational structure" },
                    { id: "paste", icon: Clipboard, title: "Paste existing standards or checklists", sub: "Import text directly and convert" },
                    { id: "spreadsheet", icon: Table2, title: "Import spreadsheet or CSV", sub: "Normalize tabular operational data" }
                  ].map((m) => (
                    <div 
                      key={m.id}
                      onClick={() => setMethod(m.id as Method)}
                      className={cn(
                        "p-5 rounded-[12px] border cursor-pointer transition-all duration-200",
                        method === m.id 
                          ? "bg-accent-blue/5 border-accent-blue" 
                          : "bg-card border-border hover:border-foreground/30 hover:bg-background-secondary"
                      )}
                    >
                      <div className="flex items-start gap-4">
                        <div className={cn(
                          "w-10 h-10 rounded-[8px] flex items-center justify-center shrink-0",
                          method === m.id ? "bg-accent-blue text-white" : "bg-background-secondary text-foreground"
                        )}>
                          <m.icon size={20} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-[15px] mb-1">{m.title}</h3>
                          <p className="text-[13px] text-foreground-secondary leading-snug">{m.sub}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input Area Wrapper */}
                <div className="bg-card rounded-[16px] border border-border p-6 card-shadow">
                  {method === "conversational" && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
                      <div className="relative">
                        <textarea 
                          value={prompt}
                          onChange={(e) => setPrompt(e.target.value)}
                          placeholder="Describe what you want to create — e.g. 'Create a guest injury incident report with witness statements and manager sign-off'"
                          className="w-full min-h-[140px] p-4 bg-background border border-border rounded-[10px] text-[15px] resize-none focus:outline-none focus:border-accent-blue focus:ring-4 focus:ring-accent-blue/10 transition-all placeholder:text-foreground-tertiary"
                        />
                        <div className="absolute bottom-4 right-4 text-[11px] font-mono text-foreground-tertiary">
                          {prompt.length} chars
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        {[
                          "Room PM checklist for PTAC units",
                          "Breakfast attendant sidework checklist",
                          "Guest injury incident report",
                          "Pool safety inspection workflow"
                        ].map((chip) => (
                          <button
                            key={chip}
                            onClick={() => setPrompt(chip)}
                            className="px-3 py-1.5 bg-background-secondary hover:bg-foreground/10 text-foreground-secondary text-[12px] font-medium rounded-full transition-colors"
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {method === "upload" && (
                    <div className="h-[200px] border-2 border-dashed border-border rounded-[10px] flex flex-col items-center justify-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300 bg-background-secondary/50">
                      <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center shadow-sm">
                        <Upload size={20} className="text-foreground-secondary" />
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-[14px]">Click to upload or drag and drop</p>
                        <p className="text-[13px] text-foreground-tertiary">PDF, DOCX, txt up to 10MB</p>
                      </div>
                    </div>
                  )}

                  {method === "paste" && (
                    <div className="animate-in fade-in slide-in-from-top-4 duration-300">
                      <textarea 
                        placeholder="Paste your raw text, bulleted lists, or standard operating procedures here..."
                        className="w-full min-h-[200px] p-4 bg-background border border-border rounded-[10px] text-[15px] font-mono resize-none focus:outline-none focus:border-accent-blue focus:ring-4 focus:ring-accent-blue/10 transition-all"
                      />
                    </div>
                  )}

                  {method === "spreadsheet" && (
                    <div className="h-[200px] border-2 border-dashed border-border rounded-[10px] flex flex-col items-center justify-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300 bg-background-secondary/50">
                      <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center shadow-sm">
                        <Table2 size={20} className="text-foreground-secondary" />
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-[14px]">Upload CSV or Excel file</p>
                        <p className="text-[13px] text-foreground-tertiary">Ensure columns have clear headers</p>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 flex justify-end">
                    <button 
                      onClick={handleGenerate}
                      disabled={method === "conversational" && !prompt.trim()}
                      className="w-full sm:w-auto h-12 px-8 flex items-center justify-center gap-2 bg-accent-blue text-white font-medium rounded-[8px] hover:bg-accent-blue/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Generate Structure <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* Processing State */}
            {processing && (
              <div className="bg-card rounded-[16px] border border-border border-l-4 border-l-accent-purple p-8 card-shadow animate-in slide-in-from-bottom-8 duration-500">
                <div className="flex justify-between items-start mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent-purple/10 flex items-center justify-center">
                      <BrainCircuit size={20} className="text-accent-purple animate-pulse" />
                    </div>
                    <h2 className="text-[18px] font-semibold">AI Conversion Engine</h2>
                  </div>
                  <span className="flex items-center gap-1.5 text-[11px] text-accent-purple font-semibold uppercase tracking-wider bg-accent-purple/10 px-2.5 py-1 rounded-[6px]">
                    <Sparkles size={12} /> AI-Assisted
                  </span>
                </div>

                <div className="space-y-3 font-mono text-[13px] text-foreground-secondary mb-8 h-[160px]">
                  {statusLines.slice(0, statusStep).map((line, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-3"
                    >
                      <Check size={14} className="text-accent-teal" />
                      {line}
                    </motion.div>
                  ))}
                  {statusStep < statusLines.length && (
                    <div className="flex items-center gap-3 text-accent-blue">
                      <span className="animate-pulse">Processing</span>
                      <span className="flex gap-0.5">
                        <span className="animate-[bounce_1s_infinite] delay-0">.</span>
                        <span className="animate-[bounce_1s_infinite] delay-100">.</span>
                        <span className="animate-[bounce_1s_infinite] delay-200">.</span>
                      </span>
                    </div>
                  )}
                </div>

                <div className="w-full h-1.5 bg-background-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-accent-purple transition-all duration-300 ease-out"
                    style={{ width: `${(statusStep / statusLines.length) * 100}%` }}
                  />
                </div>
              </div>
            )}

            {/* Draft Preview Panel */}
            {draftReady && !processing && (
              <DraftPreviewPanel 
                onModify={() => {
                  setDraftReady(false);
                  setPrompt("");
                }}
                onConfirm={handleConfirm}
              />
            )}
          </motion.div>
        ) : (
          <motion.div
            key="success-stage"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl mx-auto mt-20"
          >
            <div className="bg-card rounded-[16px] border border-border border-l-[6px] border-l-accent-teal p-8 card-shadow text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-accent-teal/10 flex items-center justify-center mb-6">
                <CheckCircle2 size={32} className="text-accent-teal" />
              </div>
              
              <div className="mb-2 flex items-center justify-center gap-2">
                <span className="flex items-center gap-1 text-[11px] text-accent-purple font-semibold uppercase tracking-wider bg-accent-purple/10 px-2 py-0.5 rounded-[4px]">
                  <Sparkles size={12} /> AI-Assisted
                </span>
              </div>

              <h2 className="text-[24px] font-semibold text-accent-teal mb-3">Draft Template Created</h2>
              <p className="text-[15px] text-foreground-secondary mb-10 max-w-[400px]">
                <strong>Guest Injury Incident Report</strong> has been created as a Draft Template and is now available for review in Template Builder.
              </p>

              <div className="flex flex-col sm:flex-row w-full gap-3">
                <button className="flex-1 h-12 flex items-center justify-center bg-primary text-primary-foreground font-medium rounded-[8px] hover:bg-primary/90 transition-colors">
                  Open in Template Builder
                </button>
                <Link href="/governance" className="flex-1 h-12 flex items-center justify-center border border-border bg-background text-foreground font-medium rounded-[8px] hover:bg-background-secondary transition-colors">
                  View Audit Entry
                </Link>
                <Link href="/dashboard" className="flex-1 h-12 flex items-center justify-center border border-border bg-background text-foreground font-medium rounded-[8px] hover:bg-background-secondary transition-colors">
                  Back to Dashboard
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </AppLayout>
  );
}

// Sub-component for Draft Preview
function DraftPreviewPanel({ onModify, onConfirm }: { onModify: () => void, onConfirm: () => void }) {
  const [sections, setSections] = useState([
    { id: 1, name: "Incident Details", fields: ["Date/Time", "Location", "Incident Type", "Description"], flagged: [] },
    { id: 2, name: "Parties Involved", fields: ["Guest Name", "Room Number", "Staff Member", "Witness Name"], flagged: [] },
    { id: 3, name: "Witness Statement", fields: ["Witness Account (long text)", "Witness Signature"], flagged: ["Witness Signature"] },
    { id: 4, name: "Manager Review", fields: ["Manager Name", "Review Notes", "Sign-off Date", "Manager Signature"], flagged: ["Manager Signature"] },
    { id: 5, name: "Follow-up Actions", fields: ["Action Required", "Assigned To", "Target Date", "Resolution Notes"], flagged: [] }
  ]);
  
  const [expandedSection, setExpandedSection] = useState<number | null>(3);
  
  const totalFlags = sections.reduce((acc, curr) => acc + curr.flagged.length, 0);

  const resolveFlag = (sectionId: number, fieldName: string) => {
    setSections(sections.map(s => {
      if (s.id === sectionId) {
        return {
          ...s,
          fields: s.fields.map(f => f === fieldName ? f.replace("Signature", "Acknowledgment Checkbox") : f),
          flagged: s.flagged.filter(f => f !== fieldName)
        };
      }
      return s;
    }));
  };

  const removeField = (sectionId: number, fieldName: string) => {
    setSections(sections.map(s => {
      if (s.id === sectionId) {
        return {
          ...s,
          fields: s.fields.filter(f => f !== fieldName),
          flagged: s.flagged.filter(f => f !== fieldName)
        };
      }
      return s;
    }));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-background-secondary/30 rounded-[16px] border border-border overflow-hidden"
    >
      <div className="p-6 bg-card border-b border-border">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="flex items-center gap-1 text-[11px] text-accent-purple font-semibold uppercase tracking-wider bg-accent-purple/10 px-2 py-0.5 rounded-[4px]">
                <Sparkles size={12} /> AI-Assisted
              </span>
              <span className="text-[11px] font-semibold text-foreground-secondary uppercase tracking-wider px-2 py-0.5 border border-border rounded-[4px]">
                Incident Report
              </span>
            </div>
            <h2 className="text-[20px] font-semibold">Guest Injury Incident Report</h2>
            <div className="font-mono text-[12px] text-foreground-tertiary mt-1">
              Generated just now · Demo User
            </div>
          </div>
        </div>

        {totalFlags > 0 && (
          <div className="flex items-center gap-3 p-3 bg-accent-amber/10 border border-accent-amber/20 rounded-[8px] text-accent-amber text-[13px] font-medium">
            <AlertTriangle size={16} />
            {totalFlags} unsupported field types flagged — review before generating draft
          </div>
        )}
      </div>

      <div className="p-6 space-y-3">
        {sections.map(section => (
          <div key={section.id} className="bg-card border border-border rounded-[10px] overflow-hidden card-shadow">
            <div 
              className="flex items-center justify-between p-4 cursor-pointer hover:bg-background-secondary transition-colors"
              onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
            >
              <div className="flex items-center gap-3">
                <ChevronRight size={18} className={cn("text-foreground-tertiary transition-transform duration-200", expandedSection === section.id && "rotate-90")} />
                <span className="font-semibold text-[15px]">{section.name}</span>
                {section.flagged.length > 0 && (
                  <AlertTriangle size={14} className="text-accent-amber" />
                )}
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[12px] font-mono text-foreground-tertiary">{section.fields.length} fields</span>
                <button className="text-foreground-tertiary hover:text-accent-terracotta p-1"><X size={16} /></button>
              </div>
            </div>

            <AnimatePresence>
              {expandedSection === section.id && (
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-4 pt-0 border-t border-border bg-background-secondary/30">
                    <ul className="space-y-2 mt-4">
                      {section.fields.map(field => {
                        const isFlagged = section.flagged.includes(field);
                        return (
                          <li key={field} className={cn(
                            "flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-[8px] border text-[14px]",
                            isFlagged ? "bg-accent-amber/5 border-accent-amber/30" : "bg-card border-border"
                          )}>
                            <div className="flex items-center gap-2">
                              {isFlagged ? (
                                <AlertTriangle size={14} className="text-accent-amber shrink-0" />
                              ) : (
                                <div className="w-1.5 h-1.5 rounded-full bg-border shrink-0" />
                              )}
                              <span className={cn("font-mono text-[13px]", isFlagged && "text-accent-amber font-medium")}>{field}</span>
                            </div>

                            {isFlagged && (
                              <div className="flex items-center gap-2 ml-6 sm:ml-0">
                                <button 
                                  onClick={() => resolveFlag(section.id, field)}
                                  className="px-3 py-1.5 bg-background border border-border text-foreground-secondary text-[12px] font-medium rounded-[6px] hover:bg-card hover:text-foreground transition-colors"
                                >
                                  Convert to Checkbox
                                </button>
                                <button 
                                  onClick={() => removeField(section.id, field)}
                                  className="px-3 py-1.5 bg-background border border-border text-accent-terracotta text-[12px] font-medium rounded-[6px] hover:bg-accent-terracotta/10 transition-colors"
                                >
                                  Remove Field
                                </button>
                              </div>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <div className="p-6 bg-card border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
        <button 
          onClick={onModify}
          className="w-full sm:w-auto h-10 px-6 border border-border text-foreground font-medium rounded-[8px] hover:bg-background-secondary transition-colors"
        >
          Modify Input
        </button>
        
        <div className="flex flex-col sm:items-end gap-2 w-full sm:w-auto">
          <button 
            onClick={onConfirm}
            className="w-full sm:w-auto h-10 px-6 bg-accent-blue text-white font-medium rounded-[8px] hover:bg-accent-blue/90 transition-colors shadow-sm"
          >
            Confirm & Generate Draft Template
          </button>
          <span className="text-[11px] text-foreground-tertiary">
            Creates an editable Draft Template. No publishing will occur.
          </span>
        </div>
      </div>
    </motion.div>
  );
}
