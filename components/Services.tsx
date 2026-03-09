"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Wrench,
  Building2,
  Layers,
  ShieldCheck,
  Ruler,
  Clock,
} from "lucide-react";

const easing: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

const services = [
  {
    number: "01",
    Icon: Wrench,
    title: "შიდა სარემონტო სამუშაოები",
    description:
      "ბინებისა და კომერციული სივრცეების სრული შიდა სარემონტო სამუშაოები - ნებისმიერი სირთულის, ნებისმიერ ფართზე. ხარისხი და ვადები გარანტირებულია.",
  },
  {
    number: "02",
    Icon: Building2,
    title: "ფასადის მოპირკეთება",
    description:
      "შენობების ფასადის კომპლექსური სარეაბილიტაციო სამუშაოები, მოპირკეთება და ენერგოეფექტური გარე სამუშაოები ევროპული სტანდარტებით.",
  },
  {
    number: "03",
    Icon: Layers,
    title: "დათბუნება და რეაბილიტაცია",
    description:
      "შენობის ენერგოეფექტური დათბუნება და ფასადის სრული რეაბილიტაცია - ხარჯების შემცირება, კომფორტის გაზრდა.",
  },
  {
    number: "04",
    Icon: ShieldCheck,
    title: "სრული სამშენებლო მომსახურება",
    description:
      "საფუძვლიდან ჩაბარებამდე - ჩვენ ვმართავთ მშენებლობის სრულ ციკლს ინჟინრული სიზუსტით და ხარისხის კონტროლით.",
  },
  {
    number: "05",
    Icon: Ruler,
    title: "პროექტირება და დაგეგმვა",
    description:
      "სამშენებლო სამუშაოების პროფესიონალური დაგეგმვა - ვადების, ბიუჯეტის და ხარისხის ზუსტი გათვლა პროექტის დაწყებამდე.",
  },
  {
    number: "06",
    Icon: Clock,
    title: "ვადების ზუსტი დაცვა",
    description:
      "ყოველი პროექტი სრულდება შეთანხმებულ ვადაში. სამუშაოების მიმდინარეობაზე მუდმივი ზედამხედველობა და კლიენტის ინფორმირება.",
  },
];

export default function Services() {
  const titleRef = useRef(null);
  const gridRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-100px" });
  const gridInView = useInView(gridRef, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-24 lg:py-32 bg-[#0a1628] scroll-mt-20">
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
            className="flex items-center gap-4 mb-7"
          >
            <div className="w-10 h-[2px] bg-[#3b82f6]" />
            <span className="text-[#60a5fa] text-xs uppercase tracking-[0.28em] font-medium">
              ჩვენი სერვისები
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
              ჩვენი მომსახურების
              <span className="block text-[#3b82f6]">პაკეტი</span>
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
              გთავაზობთ სამშენებლო სფეროს სრულ სპექტრს - ხარისხის სრული
              გარანტიით.
            </motion.p>
          </div>
        </motion.div>

        {/* Services grid */}
        <motion.div
          ref={gridRef}
          initial="hidden"
          animate={gridInView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.09 } },
          }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06]"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 1, ease: easing },
                },
              }}
              className="relative bg-[#0a1628] p-8 lg:p-10 flex flex-col gap-5 group cursor-default transition-colors duration-500 hover:bg-[#0f2040]"
            >
              {/* Ghost number */}
              <span className="font-mono text-[80px] leading-none text-white/[0.04] group-hover:text-[#1d4ed8]/10 transition-colors duration-500 select-none absolute top-3 right-5">
                {service.number}
              </span>

              {/* Icon */}
              <div className="w-12 h-12 bg-[#1d4ed8]/10 group-hover:bg-[#1d4ed8] transition-colors duration-400 flex items-center justify-center flex-shrink-0">
                <service.Icon
                  className="w-6 h-6 text-[#3b82f6] group-hover:text-white transition-colors duration-400"
                  strokeWidth={1.5}
                />
              </div>

              {/* Blue accent line */}
              <div className="w-8 h-[2px] bg-[#1d4ed8] group-hover:w-14 transition-all duration-500" />

              <h3 className="text-xl text-white relative z-10 font-semibold leading-snug group-hover:text-[#93c5fd] transition-colors">
                {service.title}
              </h3>

              <p className="text-white/40 text-sm lg:text-[15px] leading-relaxed relative z-10">
                {service.description}
              </p>

              <div className="mt-auto pt-2 flex items-center gap-2 text-white/15 group-hover:text-[#3b82f6] transition-colors duration-400">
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
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 flex items-center justify-center gap-4 text-center">
          <div className="w-16 h-px bg-white/10" />
          <p className="text-white/25 text-sm tracking-wide">
            ინდივიდუალური ფასი - პროექტის სპეციფიკიდან გამომდინარე
          </p>
          <div className="w-16 h-px bg-white/10" />
        </div>
      </div>
    </section>
  );
}
