"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

const easing: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

const checklist = [
  "შიდა სარემონტო სამუშაოები",
  "ფასადის მოპირკეთება და დათბუნება",
  "რეაბილიტაცია და გარე სამუშაოები",
  "სრული სამშენებლო მომსახურება",
  "ხარისხის კონტროლი ყოველ ეტაპზე",
];

const stats = [
  { number: 6, suffix: "+", label: "წლის გამოცდილება" },
  { number: 25, suffix: "+", label: "განხ. პროექტი" },
  { number: 50, suffix: "+", label: "კმაყოფილი კლიენტი" },
  { number: 15, suffix: "+", label: "სპეციალისტი" },
];

function StatCounter({
  number,
  suffix,
  label,
}: {
  number: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1800;
    const steps = 60;
    const increment = number / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= number) {
        setCount(number);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, number]);

  return (
    <div ref={ref} className="text-center py-5 px-2">
      <div className="font-mono text-3xl lg:text-4xl text-white font-bold leading-none mb-1">
        {count}
        {suffix}
      </div>
      <div className="text-white/40 text-[10px] uppercase tracking-widest">
        {label}
      </div>
    </div>
  );
}

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-24 lg:py-32 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Left - Image column */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: easing }}
            className="relative"
          >
            {/* Blue left accent */}
            <div className="absolute -left-4 top-8 bottom-8 w-1 bg-[#1d4ed8] rounded-full z-10" />

            {/* Main image */}
            <div
              className="relative overflow-hidden"
              style={{ aspectRatio: "4/5" }}
            >
              <Image
                src="/assets/images/about-bg.jpg"
                alt="G-Construction"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/80 via-[#0a1628]/10 to-transparent" />
            </div>

            {/* Stats grid overlay at bottom */}
            <div className="grid grid-cols-4 gap-px bg-[#1d4ed8]/20 border-t-2 border-[#1d4ed8]">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className={`bg-[#0a1628] ${i < stats.length - 1 ? "border-r border-white/8" : ""}`}
                >
                  <StatCounter {...stat} />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: easing }}
          >
            <div className="flex items-center gap-4 mb-5">
              <div className="w-10 h-[2px] bg-[#1d4ed8]" />
              <span className="text-[#1d4ed8] text-xs uppercase tracking-[0.28em] font-medium">
                ჩვენს შესახებ
              </span>
            </div>

            <h2 className="text-4xl lg:text-5xl xl:text-[54px] text-[#0a1628] leading-[1.55] font-bold tracking-tight mb-6">
              G-Construction -{" "}
              <span className="text-[#1d4ed8]">ხარისხი და გამოცდილება</span>
            </h2>

            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              მშენებლობა, სადაც ხარისხი და გამოცდილება ერთმანეთს ხვდება. ჩვენ
              ვთავაზობთ სამშენებლო მომსახურების სრულ სპექტრს - შიდა სარემონტო
              სამუშაოებიდან დაწყებული ფასადის კომპლექსურ სარეაბილიტაციო
              პროგრამებამდე.
            </p>

            <div className="flex flex-col gap-3.5 mb-10">
              {checklist.map((entry, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#1d4ed8] flex-shrink-0"
                    strokeWidth={2}
                  />
                  <span className="text-[#0a1628] font-medium text-[15px]">
                    {entry}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#0a1628] text-white text-sm tracking-wider uppercase font-semibold hover:bg-[#1d4ed8] hover:shadow-xl transition-all duration-300"
            >
              უფასო კონსულტაცია
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
