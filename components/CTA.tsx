"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const easing: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative overflow-hidden">
      <div className="grid lg:grid-cols-2 min-h-[560px]">
        {/* Left - Background image */}
        <div className="relative h-64 lg:h-auto">
          <Image
            src="/assets/images/footer-bg.jpeg"
            alt="G-Construction - პროექტი"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#0a1628]/55" />
          {/* Blue overlay strip */}
          <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#1d4ed8] to-transparent" />
        </div>

        {/* Right - Blue content panel */}
        <div className="bg-[#1d4ed8] px-10 py-16 lg:py-24 flex flex-col justify-center">
          <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.13 } },
            }}
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.7, ease: easing },
                },
              }}
              className="flex items-center gap-4 mb-7"
            >
              <div className="w-10 h-[2px] bg-blue-300" />
              <span className="text-blue-200 text-xs uppercase tracking-[0.25em] font-medium">
                დაიწყეთ დღესვე
              </span>
            </motion.div>

            <motion.h2
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 1.0, ease: easing },
                },
              }}
              className="text-4xl lg:text-5xl xl:text-6xl text-white leading-[1.5] font-bold tracking-tight mb-6"
            >
              დაიწყეთ თქვენი
              <span className="block text-blue-200">პროექტი დღეს</span>
            </motion.h2>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.9, ease: easing },
                },
              }}
              className="text-blue-100/70 text-lg leading-relaxed mb-10 max-w-md"
            >
              გაქვთ სამშენებლო ან სარემონტო გეგმა? ჩვენ მზად ვართ!
              დაგვიკავშირდით და მიიღეთ უფასო კონსულტაცია.
            </motion.p>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.8, ease: easing },
                },
              }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 px-9 py-4 bg-white text-[#1d4ed8] text-[15px] font-bold hover:bg-blue-50 hover:-translate-y-px transition-all duration-300"
              >
                კონსულტაციის მოთხოვნა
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
                href="tel:+995598217555"
                className="inline-flex items-center gap-2.5 px-9 py-4 border-2 border-blue-400/40 hover:border-white text-white text-[15px] font-medium hover:bg-white/6 transition-all duration-300"
              >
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
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.925.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                598 21 75 55
              </a>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.8, delay: 0.3, ease: easing },
                },
              }}
              className="mt-10 pt-10 border-t border-white/15 flex flex-wrap items-center gap-6"
            >
              {["უფასო კონსულტაცია", "პასუხი 10 წუთში", "გამჭვირვალე ფასი"].map(
                (item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-300" />
                    <span className="text-blue-200/70 text-sm uppercase tracking-wider">
                      {item}
                    </span>
                  </div>
                ),
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
