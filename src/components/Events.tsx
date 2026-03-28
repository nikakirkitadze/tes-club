"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { events } from "@/data/events";

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).toUpperCase();
}

export default function Events() {
  return (
    <section id="events" className="relative py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-xs tracking-[0.4em] uppercase text-white/30 mb-16"
        >
          Upcoming Events
        </motion.h2>

        <div className="space-y-1">
          {events.map((event, i) => (
            <motion.div
              key={event.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <Link
                href={`/events/${event.slug}`}
                className="group block border-t border-white/[0.06] py-8 md:py-10 hover:bg-white/[0.02] transition-all duration-500 -mx-6 px-6 md:-mx-10 md:px-10"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                  {/* Date */}
                  <div className="md:w-40 shrink-0">
                    <span className="text-xs tracking-[0.2em] text-white/30 font-mono">
                      {formatDate(event.date)}
                    </span>
                  </div>

                  {/* Title */}
                  <div className="flex-1">
                    <h3
                      className="text-xl md:text-2xl font-bold tracking-wide text-white group-hover:text-white transition-colors duration-300"
                      style={{
                        textShadow: `0 0 0px ${event.posterColor}`,
                      }}
                    >
                      <span
                        className="transition-all duration-500"
                        style={
                          {
                            "--hover-shadow": `0 0 30px ${event.posterColor}40`,
                          } as React.CSSProperties
                        }
                      >
                        {event.title}
                      </span>
                    </h3>
                  </div>

                  {/* Artists */}
                  <div className="md:w-80 shrink-0">
                    <p className="text-xs text-white/40 tracking-wide">
                      {event.artists.map((a) => a.name).join(" / ")}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div className="hidden md:block shrink-0 w-8">
                    <motion.span
                      className="text-white/20 group-hover:text-white/60 text-lg transition-colors duration-300 inline-block"
                      whileHover={{ x: 4 }}
                    >
                      →
                    </motion.span>
                  </div>
                </div>

                {/* Time */}
                <div className="mt-3 md:mt-0 md:ml-48">
                  <span className="text-[10px] tracking-[0.2em] text-white/20 font-mono uppercase">
                    {event.time}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom border */}
        <div className="border-t border-white/[0.06]" />
      </div>
    </section>
  );
}
