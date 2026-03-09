"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Layers, Clock, ShieldCheck } from "lucide-react";
import Image from "next/image";

const easing: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

const benefits = [
  {
    Icon: Award,
    number: "01",
    title: "გამოცდილება და სიზუსტე",
    description:
      "6 წელზე მეტი გამოცდილება სამშენებლო ინდუსტრიაში. ყოველი დეტალი სრულდება ინჟინრული სიზუსტით.",
  },
  {
    Icon: Layers,
    number: "02",
    title: "ხარისხიანი მასალები",
    description:
      "ვიყენებთ მხოლოდ სერტიფიცირებულ სამშენებლო მასალებს სანდო, გადამოწმებული მომწოდებლებისგან.",
  },
  {
    Icon: Clock,
    number: "03",
    title: "ვადების ზუსტი დაცვა",
    description:
      "ყოველი ეტაპი მკაცრად გაკონტროლებული. შეთანხმებული ვადის დარღვევა - ჩვენთვის მიუღებელია.",
  },
  {
    Icon: ShieldCheck,
    number: "04",
    title: "გამჭვირვალე პირობები",
    description:
      "ფასი განისაზღვრება პროექტიდან გამომდინარე. სრული გამჭვირვალობა - ყოველგვარი ფარული გადასახადების გარეშე.",
  },
];

export default function WhyUs() {
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const imageInView = useInView(imageRef, { once: true, margin: "-100px" });
  const contentInView = useInView(contentRef, { once: true, margin: "-100px" });

  return (
    <section className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Left - Image */}
          <motion.div
            ref={imageRef}
            initial={{ opacity: 0, x: -40 }}
            animate={imageInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: easing }}
            className="relative order-last lg:order-first"
          >
            <div
              className="relative overflow-hidden"
              style={{ aspectRatio: "4/5" }}
            >
              <Image
                src="/assets/images/about-bg.jpg"
                alt="G-Construction - ხარისხი"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/70 via-[#0a1628]/15 to-transparent" />
              {/* Blue top accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#1d4ed8]" />
            </div>

            {/* Floating stat badge */}
            <div className="absolute -bottom-6 -right-6 bg-[#1d4ed8] text-white p-8 hidden lg:block">
              <div className="text-5xl font-black leading-none">98%</div>
              <div className="text-blue-200 text-sm mt-1.5">
                კლიენტთა კმაყოფილება
              </div>
            </div>
          </motion.div>

          {/* Right - Benefits */}
          <div ref={contentRef}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={contentInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: easing }}
              className="flex items-center gap-4 mb-5"
            >
              <div className="w-10 h-[2px] bg-[#1d4ed8]" />
              <span className="text-[#1d4ed8] text-xs uppercase tracking-[0.28em] font-medium">
                რატომ ჩვენ
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={contentInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.1, ease: easing }}
              className="text-3xl md:text-5xl lg:text-5xl text-[#0a1628] leading-[1.55] font-bold mb-10"
            >
              რატომ ირჩევენ
              <span className="block text-[#1d4ed8]">G-Construction-ს</span>
            </motion.h2>

            <div className="flex flex-col gap-5">
              {benefits.map(({ Icon, number, title, description }, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  animate={contentInView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    duration: 0.7,
                    delay: 0.15 + index * 0.1,
                    ease: easing,
                  }}
                  className="flex gap-5 p-5 bg-slate-50 border border-slate-100 hover:border-[#1d4ed8]/20 hover:bg-white hover:shadow-md transition-all duration-400 group"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-[#1d4ed8]/8 flex items-center justify-center group-hover:bg-[#1d4ed8] transition-colors duration-400">
                    <Icon
                      className="w-5 h-5 text-[#1d4ed8] group-hover:text-white transition-colors duration-400"
                      strokeWidth={1.5}
                    />
                  </div>
                  <div>
                    <div className="text-[#1d4ed8]/30 text-xs font-mono mb-0.5">
                      {number}
                    </div>
                    <h3 className="text-base font-semibold text-[#0a1628] mb-1.5">
                      {title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={contentInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.6, ease: easing }}
              className="mt-8"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#1d4ed8] text-white text-sm tracking-wider uppercase font-semibold hover:bg-[#2563eb] hover:shadow-lg hover:shadow-[#1d4ed8]/20 transition-all duration-300"
              >
                კონსულტაციის მოთხოვნა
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
      </div>
    </section>
  );
}
