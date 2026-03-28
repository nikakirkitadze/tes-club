"use client";

import { motion } from "framer-motion";

export default function Location() {
  return (
    <section id="location" className="relative py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-xs tracking-[0.4em] uppercase text-white/30 mb-16"
        >
          Location
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-6"
          >
            <div>
              <p className="text-lg md:text-xl text-white/80 font-light">
                TES Club
              </p>
              <p className="text-sm text-white/30 mt-2 leading-relaxed">
                Former Power Station
                <br />
                Tbilisi, Georgia
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-[10px] tracking-[0.3em] uppercase text-white/20">
                Getting there
              </p>
              <p className="text-sm text-white/40 leading-relaxed">
                The entrance is unmarked. Look for the industrial gate with
                a single red light. If you know, you know.
              </p>
            </div>

            <div className="pt-4">
              <a
                href="https://maps.google.com/?q=Tbilisi+Georgia"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-white/40 hover:text-[#39ff14] transition-colors duration-300"
              >
                Open in Maps
                <span className="text-sm">↗</span>
              </a>
            </div>
          </motion.div>

          {/* Map placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative aspect-[4/3] md:aspect-auto md:min-h-[300px] overflow-hidden border border-white/[0.06]"
          >
            <div className="absolute inset-0 bg-[#0a0a0a]">
              {/* Stylized map representation */}
              <div className="absolute inset-0 opacity-20">
                {/* Grid lines */}
                {Array.from({ length: 12 }).map((_, i) => (
                  <div
                    key={`h-${i}`}
                    className="absolute left-0 right-0 h-px bg-white/10"
                    style={{ top: `${(i + 1) * 8}%` }}
                  />
                ))}
                {Array.from({ length: 12 }).map((_, i) => (
                  <div
                    key={`v-${i}`}
                    className="absolute top-0 bottom-0 w-px bg-white/10"
                    style={{ left: `${(i + 1) * 8}%` }}
                  />
                ))}
              </div>

              {/* Center pin */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  <div className="w-3 h-3 rounded-full bg-[#39ff14] pulse-glow" />
                  <div className="absolute inset-0 w-3 h-3 rounded-full bg-[#39ff14] animate-ping opacity-30" />
                </div>
              </div>

              {/* Label */}
              <div className="absolute top-1/2 left-1/2 ml-4 -translate-y-1/2">
                <span className="text-[10px] tracking-[0.2em] text-white/30 uppercase whitespace-nowrap">
                  41.7151° N, 44.8271° E
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
