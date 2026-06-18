import React from "react";
import { Link } from "wouter";
import { Shield } from "lucide-react";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <header className="fixed top-0 w-full z-[100] border-b-4 border-primary bg-background/90 backdrop-blur-md">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-primary flex items-center justify-center -skew-x-12 group-hover:bg-accent transition-colors duration-300">
              <Shield className="text-black w-7 h-7 skew-x-12" />
            </div>
            <span className="font-display text-4xl font-black tracking-tighter text-white uppercase group-hover:text-primary transition-colors">
              Ploey
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#services" className="font-display text-xl uppercase tracking-wide text-white hover:text-primary transition-colors">Services</a>
            <a href="#why" className="font-display text-xl uppercase tracking-wide text-white hover:text-primary transition-colors">Why Us</a>
            <a href="#contact" className="font-display text-xl uppercase tracking-wide text-white hover:text-primary transition-colors">Contact</a>
            <a 
              href="#contact" 
              className="bg-primary text-black font-display font-black uppercase text-xl px-6 py-2 -skew-x-12 hover:bg-white transition-all transform hover:scale-105 active:scale-95 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]"
            >
              <div className="skew-x-12">Get Protected</div>
            </a>
          </nav>
        </div>
      </header>
      
      <main className="flex-1 w-full pt-20">
        {children}
      </main>

      <footer className="bg-black border-t-8 border-primary py-12 relative overflow-hidden">
        <div className="absolute inset-0 halftone-bg opacity-20 pointer-events-none"></div>
        <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary flex items-center justify-center -skew-x-12">
              <Shield className="text-black w-6 h-6 skew-x-12" />
            </div>
            <span className="font-display text-3xl font-black tracking-tighter text-white uppercase">
              Ploey
            </span>
          </div>
          <div className="flex gap-8 text-muted-foreground font-sans text-sm">
            <span>© {new Date().getFullYear()} Ploey Security. All rights reserved.</span>
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
