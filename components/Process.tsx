"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  MessageSquare,
  ClipboardList,
  HardHat,
  CheckCircle,
} from "lucide-react";

const easing: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

const steps = [
  {
    number: "01",
    Icon: MessageSquare,
    title: "კონსულტაცია",
    description:
      "გაგვიზიარეთ თქვენი იდეა. ჩვენი სპეციალისტი შეაფასებს პროექტს და შემოგთავაზებთ ოპტიმალურ გადაწყვეტას.",
  },
  {
    number: "02",
    Icon: ClipboardList,
    title: "გეგმა და ხელშეკრულება",
    description:
      "ვადგენთ ვადებს, ბიუჯეტს და ვაფორმებთ ხელშეკრულებას - სრული გამჭვირვალობით.",
  },
  {
    number: "03",
    Icon: HardHat,
    title: "მშენებლობა",
    description:
      "სამუშაოები იწყება გამოცდილი გუნდის სრული ხარისხის კონტროლით. კლიენტი ყოველ ეტაპზე ინფორმირებულია.",
  },
  {
    number: "04",
    Icon: CheckCircle,
    title: "ჩაბარება",
    description:
      "პროექტს ვაბარებთ შეთანხმებულ ვადაში, ხარისხის სრული გარანტიით. კლიენტის კმაყოფილება - ჩვენი მიზანი.",
  },
];

export default function Process() {
  const titleRef = useRef(null);
  const stepsRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-100px" });
  const stepsInView = useInView(stepsRef, { once: true, margin: "-80px" });

  return (
    <section className="py-24 lg:py-32 bg-[#0a1628]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          ref={titleRef}
          initial="hidden"
          animate={titleInView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
          }}
          className="mb-16 lg:mb-20"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.7, ease: easing },
              },
            }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="w-10 h-[2px] bg-[#3b82f6]" />
            <span className="text-[#60a5fa] text-xs uppercase tracking-[0.28em] font-medium">
              მუშაობის პროცესი
            </span>
          </motion.div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <motion.h2
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 1, ease: easing },
                },
              }}
              className="text-4xl md:text-5xl lg:text-6xl text-white leading-[1.5] font-bold"
            >
              როგორ
              <span className="block text-[#3b82f6]">ვმუშაობთ</span>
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
              className="text-white/35 text-base lg:text-lg max-w-sm lg:text-right"
            >
              4 ეტაპი - იდეიდან სრულ ჩაბარებამდე
            </motion.p>
          </div>
        </motion.div>

        {/* Steps */}
        <motion.div
          ref={stepsRef}
          initial="hidden"
          animate={stepsInView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06]"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.9, ease: easing },
                },
              }}
              className="relative bg-[#0a1628] px-8 py-10 group hover:bg-[#0f2040] transition-colors duration-400"
            >
              {/* Step indicator */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#1d4ed8]/10 border border-[#1d4ed8]/30 flex items-center justify-center group-hover:bg-[#1d4ed8]/20 group-hover:border-[#3b82f6]/50 transition-colors">
                  <step.Icon
                    className="w-4 h-4 text-[#60a5fa]"
                    strokeWidth={1.5}
                  />
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block flex-1 h-px bg-white/8 ml-2" />
                )}
              </div>

              {/* Ghost number */}
              <div className="font-mono text-[80px] text-white/[0.04] font-bold leading-none mb-4 select-none group-hover:text-[#1d4ed8]/8 transition-colors">
                {step.number}
              </div>

              {/* Blue accent */}
              <div className="w-8 h-[2px] bg-[#1d4ed8] mb-6 group-hover:w-14 transition-all duration-500" />

              <h3 className="text-xl text-white font-semibold mb-4">
                {step.title}
              </h3>
              <p className="text-white/40 text-sm lg:text-[15px] leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={stepsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7, ease: easing }}
          className="mt-16 pt-10 border-t border-white/8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <p className="text-white/40 text-base lg:text-lg max-w-md">
            მზად ხართ თქვენი პროექტი დავიწყოთ? გიპასუხებთ 10 წუთში.
          </p>
          <a
            href="#contact"
            className="flex-shrink-0 inline-flex items-center gap-3 px-8 py-4 bg-[#1d4ed8] text-white text-sm tracking-wider uppercase font-semibold hover:bg-[#2563eb] hover:shadow-lg hover:shadow-[#1d4ed8]/20 transition-all duration-300"
          >
            პროექტის დაწყება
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
    </section>
  );
}
