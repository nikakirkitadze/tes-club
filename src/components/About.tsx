"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-xs tracking-[0.4em] uppercase text-white/30 mb-16"
        >
          About
        </motion.h2>

        <div className="space-y-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-2xl md:text-3xl lg:text-4xl font-light leading-snug text-white/80"
          >
            A former power station turned sanctuary for those who seek sound
            over spectacle.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm md:text-base leading-relaxed text-white/40 max-w-xl"
          >
            TES exists at the intersection of raw industrial architecture and
            uncompromising electronic music. No velvet ropes. No VIP. Just
            concrete, steel, and frequencies that move through your body like
            electricity through the cables that once powered this city.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-sm md:text-base leading-relaxed text-white/40 max-w-xl"
          >
            We built this space for the ones who dance with their eyes closed.
            For the artists who push boundaries. For a city that refuses to
            conform. Tbilisi&apos;s underground is not a trend — it&apos;s a
            pulse.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="pt-8 flex items-center gap-4"
          >
            <div className="w-12 h-px bg-[#39ff14]/30" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#39ff14]/40">
              Music / Freedom / Underground
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
