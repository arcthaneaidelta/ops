import React, { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { TopNav } from "@/components/TopNav";
import { FlowDiagram } from "@/components/FlowDiagram";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { milestones } from "@/data";
import { 
  ArrowRight, 
  BrainCircuit, 
  ShieldCheck, 
  Network, 
  Lock,
  Search,
  CheckCircle2,
  FileText,
  Share2,
  History,
  RotateCcw
} from "lucide-react";
import { cn } from "@/lib/utils";

function ScrollSection({ children, className }: { children: React.ReactNode; className?: string }) {
  const { ref, isVisible } = useScrollAnimation();
  
  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    const handleScroll = () => {
      if (window.scrollY > 50 && !hasScrolled) {
        setHasScrolled(true);
      }
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasScrolled]);

  const headingWords = "Turn operational intent into governed execution.".split(" ");

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground">
      <TopNav />
      
      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center bg-[#13120F] text-[#F0EDE6] overflow-hidden pt-20">
        {/* Subtle grid background */}
        <div 
          className="absolute inset-0 z-0 opacity-4 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: `40px 40px`
          }}
        />
        
        <div className="max-w-[1280px] w-full mx-auto px-[18px] md:px-[56px] relative z-10">
          <div className="max-w-4xl">
            <h1 className="font-serif text-[42px] md:text-[64px] leading-[1.1] mb-6 flex flex-wrap gap-x-3 gap-y-2">
              {mounted && headingWords.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.05 + 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : 20 }}
              transition={{ duration: 0.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-[18px] md:text-[20px] text-white/65 max-w-2xl mb-10 leading-relaxed font-sans"
            >
              Ops Studio helps hotel operations teams convert SOPs, checklists, and standards into deployment-ready operational structures — with AI assistance and full governance control.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : 20 }}
              transition={{ duration: 0.5, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center gap-4 mb-12"
            >
              <Link 
                href="/dashboard"
                className="w-full sm:w-auto px-8 h-12 flex items-center justify-center gap-2 bg-white text-[#13120F] font-semibold rounded-[8px] hover:bg-white/90 transition-colors"
              >
                Explore the Demo <ArrowRight size={18} />
              </Link>
              <button className="w-full sm:w-auto px-8 h-12 flex items-center justify-center border border-white/20 text-white font-medium rounded-[8px] hover:bg-white/5 transition-colors">
                View Architecture Docs
              </button>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: mounted ? 1 : 0 }}
              transition={{ duration: 0.5, delay: 1.0 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-white/40 font-medium uppercase tracking-wider"
            >
              <span className="flex items-center gap-1.5"><Lock size={14} /> Governance-safe</span>
              <span className="flex items-center gap-1.5"><BrainCircuit size={14} /> AI-assisted</span>
              <span className="flex items-center gap-1.5"><Network size={14} /> Non-autonomous</span>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <AnimatePresence>
          {!hasScrolled && mounted && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.3 } }}
              transition={{ delay: 2, duration: 1 }}
              className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/30"
            >
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              >
                <div className="w-4 h-4 border-r-2 border-b-2 border-current rotate-45 mb-[-8px]" />
                <div className="w-4 h-4 border-r-2 border-b-2 border-current rotate-45" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Feature Strip */}
      <ScrollSection className="py-20 md:py-32 max-w-[1280px] mx-auto px-[18px] md:px-[56px] w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card p-8 rounded-[16px] card-shadow border border-border flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-200">
            <div className="w-12 h-12 rounded-[10px] bg-accent-blue/10 text-accent-blue flex items-center justify-center mb-2">
              <FileText size={24} />
            </div>
            <h3 className="text-[20px] font-semibold leading-tight">Convert anything into operational structure</h3>
            <p className="text-[15px] text-foreground-secondary leading-relaxed">
              SOPs, uploaded PDFs, pasted checklists, spreadsheets — Ops Studio parses, normalizes, and converts them into governed deployment-compatible structures.
            </p>
          </div>
          
          <div className="bg-card p-8 rounded-[16px] card-shadow border border-border flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-200">
            <div className="w-12 h-12 rounded-[10px] bg-accent-purple/10 text-accent-purple flex items-center justify-center mb-2">
              <BrainCircuit size={24} />
            </div>
            <h3 className="text-[20px] font-semibold leading-tight">AI recommends. Humans decide. Always.</h3>
            <p className="text-[15px] text-foreground-secondary leading-relaxed">
              The AI surfaces structure, identifies recurring behaviors, and recommends deployment classifications. Nothing activates without explicit human authorization.
            </p>
          </div>
          
          <div className="bg-card p-8 rounded-[16px] card-shadow border border-border flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-200">
            <div className="w-12 h-12 rounded-[10px] bg-accent-teal/10 text-accent-teal flex items-center justify-center mb-2">
              <Share2 size={24} />
            </div>
            <h3 className="text-[20px] font-semibold leading-tight">Deploy across portfolios, properties, departments</h3>
            <p className="text-[15px] text-foreground-secondary leading-relaxed">
              Propagate operational structures across your entire organization — with scoped targeting, rollback safety, and tenant isolation intact.
            </p>
          </div>
        </div>
      </ScrollSection>

      {/* Flow Diagram */}
      <section className="py-20 bg-background-secondary border-y border-border overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-[18px] md:px-[56px] w-full flex flex-col items-center">
          <h2 className="text-[13px] font-semibold text-foreground-tertiary uppercase tracking-widest mb-12">How it works</h2>
          <FlowDiagram />
        </div>
      </section>

      {/* Governance Pillars */}
      <ScrollSection className="py-20 md:py-32 max-w-[1280px] mx-auto px-[18px] md:px-[56px] w-full">
        <h2 className="text-[13px] font-semibold text-foreground-tertiary uppercase tracking-widest mb-10">Built on Governance</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Non-Autonomous", desc: "AI may recommend. AI may not activate, publish, assign, or deploy.", icon: Network, color: "border-accent-purple" },
            { title: "Rollback-Safe", desc: "All deployment architecture remains reversible until explicitly approved.", icon: History, color: "border-accent-blue" },
            { title: "Tenant-Isolated", desc: "Every operational structure respects hotel_id enforcement and tenant boundaries.", icon: Lock, color: "border-accent-amber" },
            { title: "Audit-Traced", desc: "Every action, recommendation, acceptance, or rejection is logged immutably.", icon: Search, color: "border-accent-teal" }
          ].map((pillar, idx) => (
            <div key={idx} className="group bg-card border border-border border-l-4 hover:border-l-[4px] border-l-transparent hover:card-shadow p-6 rounded-[12px] transition-all duration-200" style={{ borderLeftColor: 'transparent' }} onMouseEnter={(e) => e.currentTarget.style.borderLeftColor = `var(--${pillar.color.split('-')[1]}-${pillar.color.split('-')[2]})`} onMouseLeave={(e) => e.currentTarget.style.borderLeftColor = 'transparent'}>
              <pillar.icon size={20} className="text-foreground-secondary mb-4" />
              <h3 className="font-semibold text-[16px] mb-2">{pillar.title}</h3>
              <p className="text-[14px] text-foreground-secondary leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </ScrollSection>

      {/* Milestones */}
      <ScrollSection className="py-20 bg-background-secondary border-t border-border">
        <div className="max-w-[1280px] mx-auto px-[18px] md:px-[56px] w-full">
          <h2 className="text-[13px] font-semibold text-foreground-tertiary uppercase tracking-widest mb-12">Delivery Milestones</h2>
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between relative gap-8 md:gap-0">
            {/* Desktop connecting line */}
            <div className="hidden md:block absolute top-6 left-[2%] right-[2%] h-[2px] bg-border z-0" />
            <div className="hidden md:block absolute top-6 left-[2%] right-[50%] h-[2px] bg-accent-teal z-0" />

            {/* Mobile connecting line */}
            <div className="md:hidden absolute top-[24px] bottom-[24px] left-6 w-[2px] bg-border z-0" />
            <div className="md:hidden absolute top-[24px] bottom-[50%] left-6 w-[2px] bg-accent-teal z-0" />

            {milestones.map((m, idx) => (
              <div key={m.id} className="relative z-10 flex md:flex-col items-center md:items-center gap-4 md:gap-3 w-full md:w-[18%]">
                <div className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center bg-card border-[2px] shrink-0",
                  m.status === "complete" ? "border-accent-teal text-accent-teal" : 
                  m.status === "in-progress" ? "border-accent-blue border-[3px] shadow-[0_0_0_4px_rgba(42,79,124,0.15)] animate-[pulse_2s_infinite]" : 
                  "border-border text-foreground-tertiary"
                )}>
                  {m.status === "complete" ? <CheckCircle2 size={24} className="fill-accent-teal/10" /> : <span className="font-mono font-medium text-[14px]">{m.id}</span>}
                </div>
                <div className="flex flex-col md:text-center mt-1">
                  <span className="font-semibold text-[14px] leading-tight mb-1">{m.title}</span>
                  <span className="text-[12px] font-mono text-foreground-tertiary">{m.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollSection>

      {/* CTA Strip */}
      <section className="py-24 bg-[#13120F] text-[#F0EDE6] text-center px-4">
        <h2 className="font-serif text-[36px] mb-4">See the full system. Right now.</h2>
        <p className="text-[16px] text-white/65 mb-8">Interactive demo — no login required. Explore every module.</p>
        <Link 
          href="/dashboard"
          className="inline-flex items-center justify-center gap-2 h-12 px-8 bg-white text-[#13120F] font-semibold rounded-[8px] hover:bg-white/90 transition-colors"
        >
          Launch Ops Studio Demo <ArrowRight size={18} />
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-12 md:py-16 text-[14px]">
        <div className="max-w-[1280px] mx-auto px-[18px] md:px-[56px] w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-6 mb-12">
          <div className="flex flex-col gap-4">
            <span className="font-sans font-semibold uppercase tracking-wider text-[15px]">Ops Studio</span>
            <p className="text-foreground-secondary leading-relaxed">Governance-aligned operational intelligence for HotelHub.</p>
          </div>
          
          <div className="flex flex-col gap-3">
            <span className="font-semibold mb-1">Platform</span>
            <Link href="/dashboard" className="text-foreground-secondary hover:text-foreground inline-block relative overflow-hidden group">
              Dashboard
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-foreground origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
            </Link>
            <Link href="/conversion" className="text-foreground-secondary hover:text-foreground inline-block relative overflow-hidden group">
              Conversion Engine
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-foreground origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
            </Link>
            <Link href="/deployment" className="text-foreground-secondary hover:text-foreground inline-block relative overflow-hidden group">
              Deployment Prep
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-foreground origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
            </Link>
            <Link href="/governance" className="text-foreground-secondary hover:text-foreground inline-block relative overflow-hidden group">
              Audit Log
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-foreground origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-semibold mb-1">Architecture</span>
            <span className="text-foreground-tertiary cursor-not-allowed">Scope v0.1</span>
            <span className="text-foreground-tertiary cursor-not-allowed">Addendum v1.2</span>
            <span className="text-foreground-tertiary cursor-not-allowed">Milestone Structure</span>
            <span className="text-foreground-tertiary cursor-not-allowed">Governance Doctrine</span>
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-semibold">Interested in building this?</span>
            <p className="text-foreground-secondary leading-relaxed mb-1">This is a freelancer demo proposal. If you'd like to discuss the build:</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Your email" className="h-10 px-3 border border-border rounded-[8px] bg-background text-[14px] w-full" />
              <button className="h-10 px-4 bg-primary text-primary-foreground font-medium rounded-[8px]">Send</button>
            </div>
          </div>
        </div>

        <div className="max-w-[1280px] mx-auto px-[18px] md:px-[56px] w-full pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-[13px] text-foreground-tertiary">
          <span>&copy; {new Date().getFullYear()} Demo Proposal</span>
          <span>Built as a proposal demo for HotelHub / OperationsHub</span>
        </div>
      </footer>
    </div>
  );
}
