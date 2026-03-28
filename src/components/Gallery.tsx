"use client";

import { motion } from "framer-motion";
import { galleryImages } from "@/data/events";

export default function Gallery() {
  return (
    <section id="gallery" className="relative py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-xs tracking-[0.4em] uppercase text-white/30 mb-16"
        >
          Gallery
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="gallery-item relative aspect-square overflow-hidden group cursor-pointer"
            >
              {/* Placeholder since we don't have real images */}
              <div
                className="absolute inset-0 transition-all duration-700 group-hover:scale-110"
                style={{
                  background: `linear-gradient(${135 + i * 45}deg, #111 0%, #1a1a1a 50%, #0d0d0d 100%)`,
                }}
              >
                {/* Simulated image texture */}
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    background: `radial-gradient(ellipse at ${30 + i * 10}% ${40 + i * 5}%, ${
                      ["#39ff14", "#ff1744", "#b026ff", "#39ff14", "#ff1744", "#b026ff", "#39ff14", "#ff1744"][i]
                    }15 0%, transparent 60%)`,
                  }}
                />
              </div>

              {/* Distortion overlay on hover */}
              <div className="distortion-overlay absolute inset-0 opacity-0 transition-opacity duration-300 mix-blend-overlay bg-gradient-to-br from-white/10 to-transparent" />

              {/* Glitch lines */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                <div
                  className="absolute h-px bg-white/20"
                  style={{
                    top: `${20 + i * 8}%`,
                    left: 0,
                    right: 0,
                  }}
                />
                <div
                  className="absolute h-px bg-[#39ff14]/10"
                  style={{
                    top: `${60 + i * 3}%`,
                    left: 0,
                    right: 0,
                  }}
                />
              </div>

              {/* Caption */}
              <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-[10px] tracking-[0.2em] text-white/60 uppercase">
                  {img.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
