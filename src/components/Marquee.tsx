import { motion } from "motion/react";

const logos = [
  "Google",
  "Apple",
  "Microsoft",
  "Amazon",
  "Meta",
  "Netflix",
  "SpaceX",
  "Tesla",
  "Adobe",
  "Spotify",
];

export default function Marquee() {
  return (
    <section className="py-16 bg-slate-950 border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-10 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500">
          Trusted by Industry Leaders
        </p>
      </div>

      <div className="relative flex overflow-x-hidden">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap gap-16 items-center"
        >
          {[...logos, ...logos].map((logo, index) => (
            <div
              key={index}
              className="text-4xl md:text-6xl font-display font-extrabold text-slate-800 hover:text-indigo-500/50 transition-colors cursor-default select-none"
            >
              {logo}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
