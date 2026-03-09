"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";

const NAV_LINKS = [
  { href: "#about", label: "ჩვენს შესახებ", id: "about" },
  { href: "#services", label: "სერვისები", id: "services" },
  { href: "#projects", label: "პროექტები", id: "projects" },
  { href: "#contact", label: "კონტაქტი", id: "contact" },
] as const;

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    let visibleSection: string | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibleSection = entry.target.id;
        });
        if (!entries.some((e) => e.isIntersecting)) setActiveSection(null);
        else if (visibleSection) setActiveSection(visibleSection);
      },
      { threshold: 0.2 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          isScrolled
            ? "bg-[#0a1628]/96 backdrop-blur-lg shadow-lg shadow-black/30 border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex items-center justify-between h-18 md:h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-[#1d4ed8] flex items-center justify-center rounded-sm font-black text-white text-xl tracking-tight flex-shrink-0 group-hover:bg-[#2563eb] transition-colors">
                G
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-white font-bold text-[15px] tracking-wide">
                  G-Construction
                </span>
                <span className="text-[#60a5fa] text-[10px] tracking-[0.18em] uppercase">
                  სამშენებლო კომპანია
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-9">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    className={`relative text-[13px] tracking-wider uppercase font-medium transition-colors duration-300 py-1
                      after:content-[''] after:absolute after:left-0 after:-bottom-1
                      after:h-[2px] after:w-full after:origin-left
                      after:transition-transform after:duration-300 after:ease-out
                      after:bg-[#3b82f6]
                      ${
                        isActive
                          ? "text-white after:scale-x-100"
                          : "text-white/50 after:scale-x-0 hover:text-white hover:after:scale-x-100"
                      }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* Right side: phone + CTA */}
            <div className="hidden lg:flex items-center gap-5">
              <a
                href="tel:+995598217555"
                className="flex items-center gap-2 text-white/50 hover:text-white text-sm transition-colors"
              >
                <Phone size={13} />
                <span className="font-mono">598 21 75 55</span>
              </a>
              <a
                href="#contact"
                className="bg-[#1d4ed8] hover:bg-[#2563eb] text-white text-[13px] font-semibold tracking-wider uppercase px-6 py-2.5 transition-colors"
              >
                კონსულტაცია
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden flex flex-col gap-1.5 w-7 h-7 justify-center z-50"
              aria-label="Toggle menu"
            >
              {[0, 1, 2].map((index) => (
                <span
                  key={index}
                  className={`block h-[1.5px] w-full transition-all duration-300 bg-white ${
                    isMobileMenuOpen
                      ? index === 0
                        ? "rotate-45 translate-y-[7px]"
                        : index === 1
                          ? "opacity-0"
                          : "-rotate-45 -translate-y-[7px]"
                      : ""
                  }`}
                />
              ))}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-[#0a1628] z-40 transition-all duration-500 lg:hidden ${
          isMobileMenuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-7 px-6">
          <div className="flex flex-col items-center gap-2 mb-4">
            <div className="w-14 h-14 bg-[#1d4ed8] flex items-center justify-center rounded-sm font-black text-white text-3xl">
              G
            </div>
            <span className="text-white font-bold text-xl tracking-widest uppercase">
              G-Construction
            </span>
            <span className="text-[#60a5fa] text-xs tracking-[0.25em] uppercase">
              სამშენებლო კომპანია
            </span>
          </div>

          <div className="w-10 h-px bg-[#1d4ed8]/60" />

          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-light tracking-widest uppercase text-white/60 hover:text-white transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-4 px-12 py-4 text-base tracking-wider uppercase bg-[#1d4ed8] text-white font-semibold hover:bg-[#2563eb] transition-all duration-300"
          >
            კონსულტაცია
          </a>

          <a
            href="tel:+995598217555"
            className="text-white/30 text-sm font-mono tracking-wider hover:text-white/60 transition-colors"
          >
            598 21 75 55
          </a>
        </div>
      </div>
    </>
  );
}
