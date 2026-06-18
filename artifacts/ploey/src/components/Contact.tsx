import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import LeadForm from "./LeadForm";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-black relative z-10 border-t-8 border-primary">
      <div className="absolute inset-0 halftone-bg opacity-30"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block bg-accent text-black font-display font-bold px-4 py-1 mb-6 text-xl tracking-widest uppercase -skew-x-12">
                <span className="block skew-x-12">Command Center</span>
              </div>
              
              <h2 className="text-5xl md:text-7xl font-display font-black text-white uppercase tracking-tight mb-8">
                Establish <br />
                <span className="text-primary">Contact</span>
              </h2>
              
              <p className="text-gray-400 font-sans mb-12 max-w-md text-lg">
                Secure your perimeter. Reach out to our tactical team to design your custom defense grid.
              </p>

              <div className="space-y-8">
                <a href="tel:0834177402" className="flex items-center gap-6 group p-4 border border-gray-800 hover:border-primary hover:bg-gray-900 transition-all clip-panel">
                  <div className="w-16 h-16 bg-primary flex items-center justify-center -skew-x-12 group-hover:scale-110 transition-transform">
                    <Phone className="w-8 h-8 text-black skew-x-12" />
                  </div>
                  <div>
                    <div className="font-sans text-xs uppercase tracking-widest text-gray-500 font-bold mb-1">Direct Line</div>
                    <div className="font-display text-3xl font-bold text-white group-hover:text-primary transition-colors">083 417 7402</div>
                  </div>
                </a>

                <a href="mailto:brian.willis29@gmail.com" className="flex items-center gap-6 group p-4 border border-gray-800 hover:border-accent hover:bg-gray-900 transition-all clip-panel">
                  <div className="w-16 h-16 bg-accent flex items-center justify-center -skew-x-12 group-hover:scale-110 transition-transform">
                    <Mail className="w-8 h-8 text-black skew-x-12" />
                  </div>
                  <div>
                    <div className="font-sans text-xs uppercase tracking-widest text-gray-500 font-bold mb-1">Encrypted Comms</div>
                    <div className="font-display text-2xl font-bold text-white group-hover:text-accent transition-colors">brian.willis29@gmail.com</div>
                  </div>
                </a>
                
                <div className="flex items-center gap-6 group p-4 border border-gray-800 hover:border-white hover:bg-gray-900 transition-all clip-panel opacity-80 grayscale">
                  <div className="w-16 h-16 bg-gray-300 flex items-center justify-center -skew-x-12">
                    <MapPin className="w-8 h-8 text-black skew-x-12" />
                  </div>
                  <div>
                    <div className="font-sans text-xs uppercase tracking-widest text-gray-500 font-bold mb-1">HQ Location</div>
                    <div className="font-display text-2xl font-bold text-white">Classified</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gray-900/80 backdrop-blur-md border-4 border-gray-800 p-8 md:p-10 relative clip-panel"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-accent to-primary"></div>
              
              <h3 className="text-3xl font-display font-bold text-white uppercase mb-2">Request Quote</h3>
              <p className="text-gray-400 font-sans text-sm mb-8">Deploy your details. We'll formulate a defense strategy.</p>
              
              <LeadForm compact />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
