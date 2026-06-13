import React, { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

export function TopNav() {
  const { theme, toggleTheme } = useTheme();
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Conversion", href: "/conversion" },
    { label: "Deployment", href: "/deployment" },
    { label: "Governance", href: "/governance" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-40 transition-all duration-200 border-b",
        scrolled
          ? "h-12 bg-background/85 backdrop-blur-md border-border text-[14px]"
          : "h-16 bg-transparent border-transparent text-[15px]"
      )}
    >
      <div className="max-w-[1280px] mx-auto px-[18px] md:px-[56px] h-full flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-baseline gap-2">
            <span className="font-sans font-semibold uppercase tracking-wider">
              Ops Studio
            </span>
            <span className="text-[11px] text-foreground-secondary uppercase tracking-widest hidden sm:inline-block">
              by HotelHub
            </span>
          </Link>
        </div>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8 font-sans font-medium text-foreground-secondary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-foreground/5 transition-colors"
            aria-label="Toggle dark mode"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          <Link
            href="/dashboard"
            className="hidden sm:flex h-8 px-4 items-center justify-center rounded-[6px] bg-primary text-primary-foreground font-medium text-[13px] hover:bg-primary/90 transition-colors"
          >
            Enter Demo →
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 -mr-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-16 bg-background z-50 flex flex-col p-6 animate-in slide-in-from-top-2">
          <nav className="flex flex-col gap-6 text-lg font-medium">
            <Link href="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto pt-6 border-t border-border">
            <Link
              href="/dashboard"
              className="flex h-12 w-full items-center justify-center rounded-[10px] bg-primary text-primary-foreground font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Launch Ops Studio Demo
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
