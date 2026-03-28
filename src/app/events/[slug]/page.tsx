"use client";

import { useParams } from "next/navigation";
import { events } from "@/data/events";
import { motion } from "framer-motion";
import Link from "next/link";
import { notFound } from "next/navigation";

function formatDateLong(dateStr: string): string {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function EventPage() {
  const params = useParams();
  const event = events.find((e) => e.slug === params.slug);

  if (!event) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Back nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-5 md:px-10">
        <Link
          href="/#events"
          className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-white/40 hover:text-white/80 transition-colors"
        >
          <span>←</span>
          Back
        </Link>
      </nav>

      <main className="pt-24 pb-16 px-6 md:px-10">
        <div className="max-w-3xl mx-auto">
          {/* Poster area */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[3/4] md:aspect-[16/9] mb-12 overflow-hidden border border-white/[0.06]"
          >
            <div className="absolute inset-0 bg-[#0a0a0a]">
              {/* Abstract poster visualization */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  background: `radial-gradient(ellipse at 30% 50%, ${event.posterColor} 0%, transparent 50%)`,
                }}
              />
              <div
                className="absolute inset-0 opacity-5"
                style={{
                  background: `radial-gradient(ellipse at 70% 30%, ${event.posterColor} 0%, transparent 40%)`,
                }}
              />

              {/* Title overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-[10px] tracking-[0.5em] uppercase mb-6"
                  style={{ color: `${event.posterColor}60` }}
                >
                  TES Presents
                </motion.span>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-wide text-white"
                >
                  {event.title}
                </motion.h1>
              </div>
            </div>
          </motion.div>

          {/* Event info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="space-y-12"
          >
            {/* Date & Time */}
            <div className="flex flex-col sm:flex-row gap-8">
              <div>
                <p className="text-[10px] tracking-[0.3em] uppercase text-white/20 mb-2">
                  Date
                </p>
                <p className="text-sm text-white/70">
                  {formatDateLong(event.date)}
                </p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.3em] uppercase text-white/20 mb-2">
                  Time
                </p>
                <p className="text-sm text-white/70 font-mono">
                  {event.time}
                </p>
              </div>
            </div>

            {/* Lineup */}
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-white/20 mb-6">
                Lineup
              </p>
              <div className="space-y-4">
                {event.artists.map((artist, i) => (
                  <motion.div
                    key={artist.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className="flex items-center gap-4 group"
                  >
                    <span className="text-lg md:text-xl text-white/80 font-light">
                      {artist.name}
                    </span>
                    {artist.role && (
                      <span
                        className="text-[10px] tracking-[0.2em] uppercase px-2 py-0.5 border"
                        style={{
                          color: `${event.posterColor}80`,
                          borderColor: `${event.posterColor}20`,
                        }}
                      >
                        {artist.role}
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <p className="text-sm md:text-base leading-relaxed text-white/40 max-w-lg">
                {event.description}
              </p>
            </div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              {event.ticketUrl && (
                <a
                  href={event.ticketUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center px-8 py-3 text-xs tracking-[0.3em] uppercase transition-all duration-500"
                  style={{
                    border: `1px solid ${event.posterColor}40`,
                    color: event.posterColor,
                  }}
                >
                  <span className="relative z-10">Get Ticket</span>
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `${event.posterColor}10`,
                    }}
                  />
                </a>
              )}
              {event.instagramUrl && (
                <a
                  href={event.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-3 border border-white/10 text-white/40 text-xs tracking-[0.3em] uppercase hover:border-white/20 hover:text-white/60 transition-all duration-500"
                >
                  Open Instagram
                </a>
              )}
            </motion.div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
