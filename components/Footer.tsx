"use client";

import { Phone, Mail, Facebook, MapPin } from "lucide-react";
import Image from "next/image";

const COMPANY_LINKS = [
  { href: "#about", label: "ჩვენს შესახებ" },
  { href: "#services", label: "სერვისები" },
  { href: "#projects", label: "პროექტები" },
  { href: "#contact", label: "კონტაქტი" },
] as const;

const SERVICE_LINKS = [
  { label: "შიდა სარემონტო სამუშაოები" },
  { label: "ფასადის მოპირკეთება" },
  { label: "დათბუნება და რეაბილიტაცია" },
  { label: "სრული სამშენებლო მომსახურება" },
] as const;

const FACEBOOK_URL = "https://www.facebook.com/gconstruction";

export default function Footer() {
  return (
    <footer className="bg-[#060f1e] text-white">
      {/* Blue gradient top bar */}
      <div className="h-[3px] bg-gradient-to-r from-[#0a1628] via-[#1d4ed8] to-[#0a1628]" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 pt-16 lg:pt-20 pb-8 lg:pb-10">
        {/* Top section: brand + image */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-14 lg:mb-16 items-center">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-11 h-11 bg-[#1d4ed8] flex items-center justify-center rounded-sm font-black text-white text-2xl">
                G
              </div>
              <div>
                <p className="text-white font-bold text-base tracking-[0.15em] uppercase leading-tight">
                  G-Construction
                </p>
                <p className="text-[#3b82f6] text-[10px] uppercase tracking-[0.25em]">
                  სამშენებლო კომპანია
                </p>
              </div>
            </div>

            <h2 className="text-3xl lg:text-4xl xl:text-[44px] mb-7 tracking-tight leading-[1.55] font-bold">
              ხარისხიანი მშენებლობა,
              <span className="block text-[#3b82f6]">ყოველ პროექტში</span>
            </h2>

            <p className="text-base text-white/35 leading-relaxed max-w-[400px] mb-8">
              მშენებლობა, სადაც ხარისხი და გამოცდილება ერთმანეთს ხვდება.
              G-Construction - მშენებლობის სრული პროცესი.
            </p>

            <div className="flex flex-col gap-3">
              <a
                href="tel:+995598217555"
                className="inline-flex items-center gap-3 text-white/45 hover:text-[#60a5fa] transition-colors duration-300 text-sm group"
              >
                <Phone className="w-4 h-4 text-[#3b82f6]" />
                <span className="font-mono">598 21 75 55</span>
              </a>
              <a
                href="mailto:info@gconstruction.ge"
                className="inline-flex items-center gap-3 text-white/45 hover:text-[#60a5fa] transition-colors duration-300 text-sm"
              >
                <Mail className="w-4 h-4 text-[#3b82f6]" />
                info@gconstruction.ge
              </a>
            </div>
          </div>

          {/* Right - image with stats */}
          <div className="flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[540px] h-[220px] md:h-[280px] overflow-hidden">
              <Image
                src="/assets/images/footer-bg.jpeg"
                alt="G-Construction"
                fill
                className="object-cover opacity-50"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#060f1e]/60 to-transparent" />
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#1d4ed8]" />

              <div className="absolute bottom-5 left-5 bg-[#0a1628]/90 backdrop-blur-sm border border-[#1d4ed8]/20 px-5 py-4">
                <div className="text-[#3b82f6] font-mono text-3xl font-bold leading-none mb-1">
                  25+
                </div>
                <div className="text-white/40 text-[10px] uppercase tracking-widest">
                  განხ. პროექტი
                </div>
              </div>
              <div className="absolute bottom-5 right-5 bg-[#0a1628]/90 backdrop-blur-sm border border-[#1d4ed8]/20 px-5 py-4">
                <div className="text-[#3b82f6] font-mono text-3xl font-bold leading-none mb-1">
                  6+
                </div>
                <div className="text-white/40 text-[10px] uppercase tracking-widest">
                  წლის გამოცდ.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/6 mb-12" />

        {/* Links grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          {/* Company */}
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.22em] mb-6 text-white/20 font-semibold">
              კომპანია
            </h3>
            <ul className="space-y-3.5">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/50 hover:text-[#60a5fa] transition-colors duration-300 text-[15px]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.22em] mb-6 text-white/20 font-semibold">
              სერვისები
            </h3>
            <ul className="space-y-3.5">
              {SERVICE_LINKS.map((service) => (
                <li key={service.label}>
                  <a
                    href="#services"
                    className="text-white/50 hover:text-[#60a5fa] transition-colors duration-300 text-[15px]"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.22em] mb-6 text-white/20 font-semibold">
              კონტაქტი
            </h3>
            <ul className="space-y-3.5">
              <li>
                <a
                  href="tel:+995598217555"
                  className="text-white/50 hover:text-[#60a5fa] transition-colors duration-300 text-[15px] font-mono flex items-center gap-2 group"
                >
                  <Phone className="w-3.5 h-3.5 text-white/20 group-hover:text-[#3b82f6] transition-colors" />
                  598 21 75 55
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@gconstruction.ge"
                  className="text-white/50 hover:text-[#60a5fa] transition-colors duration-300 text-[15px] flex items-center gap-2 group"
                >
                  <Mail className="w-3.5 h-3.5 text-white/20 group-hover:text-[#3b82f6] transition-colors" />
                  info@gconstruction.ge
                </a>
              </li>
              <li className="flex items-center gap-2 text-white/35 text-[15px]">
                <MapPin className="w-3.5 h-3.5 text-white/20 flex-shrink-0" />
                თბილისი, საქართველო
              </li>
            </ul>
          </div>

          {/* Social + CTA */}
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.22em] mb-6 text-white/20 font-semibold">
              გამოგვყევით
            </h3>
            <div className="flex gap-3 mb-8">
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 border border-white/10 flex items-center justify-center text-white/35 hover:text-white hover:border-[#1d4ed8]/60 hover:bg-[#1d4ed8]/15 transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1d4ed8] text-white text-sm font-semibold tracking-wide uppercase hover:bg-[#2563eb] transition-all duration-300"
            >
              კონსულტაცია
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/6 pt-7">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/20 text-sm font-mono">
              © {new Date().getFullYear()} G-Construction. ყველა უფლება დაცულია.
            </p>
            <p className="text-white/20 text-sm">
              სამშენებლო კომპანია · გ-კონსტრაქშენი · თბილისი, საქართველო
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
