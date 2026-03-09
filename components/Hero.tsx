"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const STATS = [
  { number: "6+", label: "წლის გამოცდილება" },
  { number: "25+", label: "დასრულებული პროექტი" },
  { number: "50+", label: "კმაყოფილი კლიენტი" },
  { number: "15+", label: "სპეციალისტი" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/assets/images/hero.jpg"
          alt="G-Construction"
          fill
          className="object-cover"
          priority
        />
        {/* Layered dark overlay with blue tint */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/95 via-[#0a1628]/80 to-[#0a1628]/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/90 via-transparent to-[#0a1628]/40" />
      </div>

      {/* Blue accent line top */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
        className="absolute top-0 left-0 right-0 h-[3px] bg-[#1d4ed8] origin-left z-10"
      />

      {/* Vertical line accent */}
      <div className="absolute left-[10%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#1d4ed8]/20 to-transparent hidden xl:block" />

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative flex-1 flex items-center"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 w-full pt-28 pb-8">
          <div className="max-w-3xl">
            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1.0,
                delay: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="text-[clamp(3rem,8vw,5.5rem)] font-bold text-white leading-[1.45] tracking-tight mb-6"
            >
              სრული
              <span className="block text-[#3b82f6]">სამშენებლო</span>
              მომსახურება
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.85 }}
              className="text-lg md:text-xl text-white/55 max-w-xl mb-10 leading-relaxed"
            >
              მშენებლობა, სადაც ხარისხი და გამოცდილება ერთმანეთს ხვდება.
              <br className="hidden md:block" />
              შიდა სარემონტო, ფასადი, მშენებლობა - ერთი გუნდი.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.05 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <a
                href="#contact"
                className="group flex items-center gap-2.5 px-9 py-4 bg-[#1d4ed8] text-white text-[15px] font-semibold hover:bg-[#2563eb] hover:shadow-2xl hover:shadow-[#1d4ed8]/30 hover:-translate-y-px transition-all duration-300 tracking-wide"
              >
                უფასო კონსულტაცია
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
              <a
                href="#projects"
                className="px-9 py-4 border border-white/20 text-white text-[15px] font-medium hover:bg-white/8 hover:border-white/40 transition-all duration-300 tracking-wide"
              >
                ჩვენი პროექტები
              </a>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.2 }}
        className="relative bg-black/50 backdrop-blur-sm border-t border-white/8"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {STATS.map((stat, i) => (
              <div
                key={i}
                className={`py-5 px-4 text-center ${i < STATS.length - 1 ? "border-r border-white/8" : ""}`}
              >
                <div className="text-[#3b82f6] font-mono text-2xl md:text-3xl font-bold leading-none mb-1">
                  {stat.number}
                </div>
                <div className="text-white/35 text-[10px] md:text-[11px] uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
