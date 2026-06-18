import React from "react";
import { motion } from "framer-motion";
import { ShieldAlert, Crosshair, Zap, ShieldCheck } from "lucide-react";

export default function WhyPloey() {
  const stats = [
    { value: "99.9%", label: "Uptime Guaranteed" },
    { value: "<3m", label: "Minute Response" },
    { value: "0", label: "Compromises" },
    { value: "24/7", label: "Tactical Overwatch" },
  ];

  return (
    <section id="why" className="py-16 sm:py-24 lg:py-32 bg-background relative overflow-hidden clip-diagonal-reverse z-20 -mt-8 sm:-mt-16">
      <div className="absolute inset-0 halftone-bg-yellow opacity-10"></div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
          <div className="flex-1 w-full relative">
            <div className="absolute -inset-4 bg-primary/20 blur-2xl z-0"></div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative z-10 border-4 border-primary bg-black p-2 clip-panel"
            >
              <img
                src="/hero-bg.png"
                alt="Tactical Overwatch"
                className="w-full h-auto grayscale contrast-150 brightness-75"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-color"></div>

              <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 bg-primary text-black p-3 sm:p-4 -skew-x-12 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] border-2 border-black">
                <div className="skew-x-12">
                  <div className="text-2xl sm:text-4xl font-display font-black leading-none">ZERO</div>
                  <div className="text-xs font-sans uppercase font-bold tracking-widest">Breaches</div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="flex-1 w-full">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-3 py-1 uppercase tracking-widest font-sans text-xs font-bold mb-4 sm:mb-6 border border-accent/50">
                <Crosshair className="w-4 h-4" /> Tactical Advantage
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-black text-white uppercase tracking-tight mb-6 sm:mb-8">
                We Don't{" "}
                <span className="text-primary glitch-hover inline-block">Monitor.</span>
                <br />
                We{" "}
                <span className="border-b-4 border-accent pb-1">Dominate.</span>
              </h2>

              <div className="space-y-5 sm:space-y-6 mb-8 sm:mb-12">
                {[
                  {
                    icon: ShieldAlert,
                    title: "Preemptive Striking",
                    text: "We don't wait for alarms to trigger. Our AI predictive models identify threats before they breach your perimeter.",
                  },
                  {
                    icon: Zap,
                    title: "Kinetic Response",
                    text: "When a perimeter is tested, our protocols lock down the facility, illuminate the target, and dispatch response teams simultaneously.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Unhackable Infrastructure",
                    text: "Encrypted on closed loops. If the grid goes down, your defense grid stays active with redundant power matrices.",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-3 sm:gap-4 group">
                    <div className="mt-1 flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-gray-900 border border-gray-700 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-colors">
                      <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 group-hover:text-black transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-display text-xl sm:text-2xl font-bold text-white uppercase mb-1">
                        {item.title}
                      </h4>
                      <p className="text-gray-400 font-sans text-sm">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-12 sm:mt-20">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-black border border-gray-800 p-4 sm:p-6 text-center hover:border-primary transition-colors group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
              <div className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white group-hover:text-primary transition-colors mb-1 sm:mb-2">
                {stat.value}
              </div>
              <div className="font-sans text-xs uppercase tracking-widest text-gray-500 font-bold">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
