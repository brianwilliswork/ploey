import React, { useState, useEffect } from "react";
import { Link } from "wouter";
import { Shield, Menu, X, Phone } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#services", label: "Services" },
    { href: "#why", label: "Why Us" },
    { href: "#contact", label: "Contact" },
  ];

  const handleNavClick = () => setMenuOpen(false);

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <header
        className={`fixed top-0 w-full z-[100] border-b-4 border-primary transition-all duration-300 ${
          scrolled ? "bg-background/95 backdrop-blur-md" : "bg-background/90 backdrop-blur-sm"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 sm:gap-3 group">
            <div className="w-9 h-9 sm:w-12 sm:h-12 bg-primary flex items-center justify-center -skew-x-12 group-hover:bg-accent transition-colors duration-300">
              <Shield className="text-black w-5 h-5 sm:w-7 sm:h-7 skew-x-12" />
            </div>
            <span className="font-display text-3xl sm:text-4xl font-black tracking-tighter text-white uppercase group-hover:text-primary transition-colors">
              Ploey
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="font-display text-xl uppercase tracking-wide text-white hover:text-primary transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-primary text-black font-display font-black uppercase text-xl px-6 py-2 -skew-x-12 hover:bg-white transition-all transform hover:scale-105 active:scale-95 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]"
            >
              <div className="skew-x-12">Get Protected</div>
            </a>
          </nav>

          <div className="flex md:hidden items-center gap-3">
            <a
              href="tel:0834177402"
              className="flex items-center gap-1 bg-primary text-black px-3 py-1.5 -skew-x-12 font-display font-black text-sm uppercase"
            >
              <span className="skew-x-12 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5" /> Call
              </span>
            </a>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="w-10 h-10 flex items-center justify-center border-2 border-primary text-primary hover:bg-primary hover:text-black transition-colors"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-background border-t-2 border-primary">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={handleNavClick}
                  className="font-display text-2xl uppercase tracking-wide text-white hover:text-primary hover:bg-gray-900 transition-colors px-4 py-3 border-l-4 border-transparent hover:border-primary"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={handleNavClick}
                className="mt-3 bg-primary text-black font-display font-black uppercase text-xl px-6 py-3 text-center -skew-x-6 hover:bg-white transition-colors"
              >
                <span className="block skew-x-6">Get Protected</span>
              </a>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1 w-full pt-16 sm:pt-20">
        {children}
      </main>

      <WhatsAppButton />

      <footer className="bg-black border-t-8 border-primary py-10 sm:py-12 relative overflow-hidden">
        <div className="absolute inset-0 halftone-bg opacity-20 pointer-events-none"></div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center gap-6 sm:flex-row sm:justify-between sm:items-center">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary flex items-center justify-center -skew-x-12">
              <Shield className="text-black w-5 h-5 skew-x-12" />
            </div>
            <span className="font-display text-2xl sm:text-3xl font-black tracking-tighter text-white uppercase">
              Ploey
            </span>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-8 text-muted-foreground font-sans text-sm text-center">
            <span>© {new Date().getFullYear()} Ploey Security. All rights reserved.</span>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors">Privacy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
