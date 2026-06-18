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
    img: "/hero-bg.png" // Reusing hero image for dramatic effect
  },
  {
    id: "alarm",
    title: "Intrusion Alarms",
    desc: "Military-grade perimeter defense. Unforgiving sirens and instant tactical response alerts.",
    icon: BellRing,
    color: "bg-accent",
    textColor: "text-black",
    img: "/alarm-system.png"
  },
  {
    id: "access",
    title: "Access Control",
    desc: "Biometric and NFC entry points. You dictate exactly who breaches your walls.",
    icon: Fingerprint,
    color: "bg-secondary",
    textColor: "text-white",
    img: "/access-control.png"
  },
  {
    id: "automation",
    title: "Smart Automation",
    desc: "Total environmental dominion from a single command interface. Lights, locks, and climate.",
    icon: Cpu,
    color: "bg-muted",
    textColor: "text-white",
    img: "/alarm-system.png" // Reusing alarm image
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-card relative z-10">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl font-display font-black text-white uppercase tracking-tight">
            The <span className="text-primary">Arsenal</span>
          </h2>
          <div className="w-24 h-2 bg-primary mt-4 -skew-x-12"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc, i) => (
            <motion.div
              key={svc.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative h-[450px] overflow-hidden clip-panel bg-black border-2 border-border hover:border-primary transition-colors duration-300"
            >
              {/* Background Image with Overlay */}
              <div className="absolute inset-0 z-0">
                <img src={svc.img} alt={svc.title} className="w-full h-full object-cover opacity-30 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-out" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
              </div>

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-8">
                <div className={`w-14 h-14 ${svc.color} flex items-center justify-center -skew-x-12 mb-6 group-hover:scale-110 transition-transform`}>
                  <svc.icon className={`w-7 h-7 ${svc.textColor} skew-x-12`} />
                </div>
                
                <h3 className="text-3xl font-display font-bold text-white uppercase mb-3 leading-none group-hover:text-primary transition-colors">
                  {svc.title}
                </h3>
                
                <p className="text-gray-400 font-sans text-sm leading-relaxed mb-6 group-hover:text-gray-200 transition-colors">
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
