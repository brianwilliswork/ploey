import React from "react";
import { motion } from "framer-motion";
import LeadForm from "./LeadForm";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex flex-col lg:flex-row items-center justify-center clip-diagonal bg-black pt-8 pb-24 sm:pb-32">
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.png"
          alt="Surveillance technology"
          className="w-full h-full object-cover opacity-40 mix-blend-luminosity grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
        <div className="absolute inset-0 halftone-bg opacity-30"></div>
        <div className="scan-line"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10 flex flex-col lg:flex-row gap-8 lg:gap-12 items-center w-full">
        <div className="flex-1 text-center lg:text-left w-full">
          <motion.div
            initial={{ opacity: 0, y: 50, skewX: -10 }}
            animate={{ opacity: 1, y: 0, skewX: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="inline-block bg-primary text-black font-display font-bold px-3 py-1 mb-4 sm:mb-6 text-base sm:text-xl tracking-widest uppercase -skew-x-12 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]">
              <span className="block skew-x-12">Next-Gen Security</span>
            </div>

            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-black text-white leading-[0.85] tracking-tighter uppercase mb-4 sm:mb-6">
              Refuse <br />
              <span className="text-primary block mt-2 glitch-hover relative">
                To Settle
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-gray-300 font-sans max-w-xl mx-auto lg:mx-0 mb-6 sm:mb-10 border-l-4 border-accent pl-4">
              Ordinary protection is obsolete. Equip your home or business with a tactical security apparatus designed for the elite.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="flex-1 w-full max-w-md lg:max-w-lg"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
        >
          <div className="bg-card/90 backdrop-blur-xl border-2 border-border p-5 sm:p-8 relative overflow-hidden group clip-panel">
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary"></div>

            <div className="absolute top-0 right-0 bg-primary text-black font-display font-bold px-4 py-1 text-xs sm:text-sm tracking-wider uppercase transform translate-x-4 -translate-y-1 rotate-45 z-10 hidden sm:block">
              Priority Response
            </div>

            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white uppercase mb-1 sm:mb-2">Get Protected</h2>
            <p className="text-muted-foreground mb-4 sm:mb-6 font-sans text-sm">Deploy the Ploey system to your location.</p>

            <LeadForm />
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-8 bg-primary -skew-y-2 translate-y-4"></div>
      <div className="absolute bottom-0 left-0 w-full h-4 bg-accent -skew-y-2 translate-y-8"></div>
    </section>
  );
}
