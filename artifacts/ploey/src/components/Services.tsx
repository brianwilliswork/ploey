import React from "react";
import { motion } from "framer-motion";
import { Camera, BellRing, Fingerprint, Cpu } from "lucide-react";

const services = [
  {
    id: "cctv",
    title: "CCTV Surveillance",
    desc: "4K resolution, night-vision enabled kinetic tracking cameras. See everything. Miss nothing.",
    icon: Camera,
    color: "bg-primary",
    textColor: "text-black",
    img: "/hero-bg.png",
  },
  {
    id: "alarm",
    title: "Intrusion Alarms",
    desc: "Military-grade perimeter defense. Unforgiving sirens and instant tactical response alerts.",
    icon: BellRing,
    color: "bg-accent",
    textColor: "text-black",
    img: "/alarm-system.png",
  },
  {
    id: "access",
    title: "Access Control",
    desc: "Biometric and NFC entry points. You dictate exactly who breaches your walls.",
    icon: Fingerprint,
    color: "bg-secondary",
    textColor: "text-white",
    img: "/access-control.png",
  },
  {
    id: "automation",
    title: "Smart Automation",
    desc: "Total environmental dominion from a single command interface. Lights, locks, and climate.",
    icon: Cpu,
    color: "bg-muted",
    textColor: "text-white",
    img: "/alarm-system.png",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 sm:py-24 bg-card relative z-10">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-10 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-black text-white uppercase tracking-tight">
            The <span className="text-primary">Arsenal</span>
          </h2>
          <div className="w-24 h-2 bg-primary mt-4 -skew-x-12"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {services.map((svc, i) => (
            <motion.div
              key={svc.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative h-[320px] sm:h-[400px] lg:h-[450px] overflow-hidden clip-panel bg-black border-2 border-border hover:border-primary transition-colors duration-300"
            >
              <div className="absolute inset-0 z-0">
                <img
                  src={svc.img}
                  alt={svc.title}
                  className="w-full h-full object-cover opacity-30 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
              </div>

              <div className="relative z-10 h-full flex flex-col justify-end p-5 sm:p-8">
                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 ${svc.color} flex items-center justify-center -skew-x-12 mb-4 sm:mb-6 group-hover:scale-110 transition-transform`}
                >
                  <svc.icon className={`w-6 h-6 sm:w-7 sm:h-7 ${svc.textColor} skew-x-12`} />
                </div>

                <h3 className="text-2xl sm:text-3xl font-display font-bold text-white uppercase mb-2 sm:mb-3 leading-none group-hover:text-primary transition-colors">
                  {svc.title}
                </h3>

                <p className="text-gray-400 font-sans text-sm leading-relaxed mb-4 sm:mb-6 group-hover:text-gray-200 transition-colors">
                  {svc.desc}
                </p>

                <div className="h-1 w-full bg-border group-hover:bg-primary transition-colors relative overflow-hidden">
                  <div className="absolute top-0 left-0 h-full w-full bg-white transform -translate-x-full group-hover:animate-[scanline_1.5s_ease-in-out_infinite]"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
