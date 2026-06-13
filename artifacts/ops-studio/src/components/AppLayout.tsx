import React, { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { BottomTabBar } from "./BottomTabBar";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { Link } from "wouter";

export function AppLayout({ children }: { children: ReactNode }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex min-h-[100dvh] bg-background">
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-w-0 pb-16 md:pb-0 lg:pl-[240px] md:pl-[48px] transition-all duration-300">
        {/* Mobile top header for inner pages */}
        <header className="md:hidden h-14 border-b border-border flex items-center justify-between px-4 sticky top-0 bg-background/90 backdrop-blur-md z-20">
          <Link href="/" className="font-sans font-semibold uppercase tracking-wider text-[14px]">
            Ops Studio
          </Link>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-foreground/5 transition-colors"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </header>

        {/* Desktop Theme Toggle (floating top right) */}
        <div className="hidden md:flex fixed top-4 right-4 z-40">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-background border border-border hover:bg-foreground/5 transition-colors card-shadow"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        <div className="flex-1 w-full max-w-[1280px] mx-auto px-[18px] md:px-[56px] py-6 md:py-10">
          {children}
        </div>
      </main>

      <BottomTabBar />
    </div>
  );
}
