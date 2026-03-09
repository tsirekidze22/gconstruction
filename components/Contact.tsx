"use client";

import { useState, useRef } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Check,
  Loader2,
  Facebook,
} from "lucide-react";
import { motion, useInView, Variants } from "framer-motion";

const easing: [number, number, number, number] = [0.25, 0.1, 0.25, 1.0];

const FACEBOOK_URL = "https://www.facebook.com/gconstruction";

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easing } },
};

const fadeUpLargeVariants: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.0, ease: easing } },
};

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name || formData.name.length < 2) {
      newErrors.name = "სახელი უნდა იყოს მინიმუმ 2 სიმბოლო";
    }
    if (!formData.phone) {
      newErrors.phone = "ტელეფონი სავალდებულოა";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);

    try {
      if (formData.website) {
        setIsSubmitted(true);
        setIsSubmitting(false);
        return;
      }

      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          message: formData.message,
          source: "website",
        }),
      });

      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: "", phone: "", message: "", website: "" });
        setErrors({});
      }, 6000);
    } catch {
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.18 } },
      }}
      className="py-20 lg:py-32 px-6 lg:px-20 bg-[#f0f4f8] scroll-mt-32"
    >
      <section id="contact" className="max-w-7xl mx-auto scroll-mt-12">
        {/* Success Modal */}
        {isSubmitted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: easing }}
              className="bg-white p-8 lg:p-12 max-w-md w-full text-center shadow-2xl"
            >
              <div className="w-16 h-16 bg-[#1d4ed8]/10 flex items-center justify-center mx-auto mb-6">
                <Check className="w-8 h-8 text-[#1d4ed8]" />
              </div>
              <h3 className="text-2xl text-[#0a1628] mb-4 font-bold">
                მოთხოვნა მიღებულია
              </h3>
              <p className="text-slate-500 mb-6">
                ჩვენ დაგიკავშირდებით მაქსიმუმ 10 წუთში.
              </p>
              <div className="flex gap-3 justify-center flex-wrap">
                <a
                  href="tel:+995598217555"
                  className="inline-flex items-center gap-2 bg-[#0a1628] text-white px-6 py-3 hover:bg-[#1d4ed8] transition-colors text-sm font-semibold"
                >
                  <Phone className="w-4 h-4" />
                  598 21 75 55
                </a>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1877F2] text-white px-6 py-3 hover:bg-blue-700 transition-colors text-sm font-semibold"
                >
                  <Facebook className="w-4 h-4" />
                  Facebook
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Header */}
        <div className="md:text-center mb-16 lg:mb-20">
          <motion.div
            variants={fadeUpVariants}
            className="inline-flex items-center gap-4 mb-6"
          >
            <div className="w-8 h-[2px] bg-[#1d4ed8]" />
            <span className="text-[#1d4ed8] text-xs uppercase tracking-[0.28em] font-medium">
              კონტაქტი
            </span>
            <div className="w-8 h-[2px] bg-[#1d4ed8] hidden md:block" />
          </motion.div>

          <motion.h2
            variants={fadeUpLargeVariants}
            className="text-3xl lg:text-6xl xl:text-7xl text-[#0a1628] tracking-tight leading-[1.55] mb-6 font-bold"
          >
            დავიწყოთ თქვენი
            <span className="block text-[#1d4ed8]">პროექტი დღეს</span>
          </motion.h2>

          <motion.p
            variants={fadeUpVariants}
            className="text-base lg:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed"
          >
            გაგვიზიარეთ თქვენი იდეა. ჩვენ შევაფასებთ და დაგიკავშირდებით 10
            წუთში.
          </motion.p>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Form */}
          <motion.div
            variants={fadeUpVariants}
            className="lg:col-span-3 flex order-1 lg:order-2"
          >
            <div className="bg-white p-6 md:p-10 lg:p-12 border border-slate-200 shadow-sm w-full">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="relative">
                  <label
                    htmlFor="name"
                    className={`absolute left-5 transition-all duration-300 pointer-events-none ${
                      focusedField === "name" || formData.name
                        ? "top-2 text-xs text-slate-400"
                        : "top-5 text-base text-slate-400"
                    }`}
                  >
                    თქვენი სახელი *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full pt-7 pb-3 px-5 bg-slate-50 border-2 outline-none transition-all duration-300 min-h-[54px] text-[#0a1628] ${
                      focusedField === "name"
                        ? "border-[#1d4ed8] bg-white"
                        : errors.name
                          ? "border-red-400"
                          : "border-transparent hover:border-slate-200"
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1 ml-1">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="relative">
                  <label
                    htmlFor="phone"
                    className={`absolute left-5 transition-all duration-300 pointer-events-none ${
                      focusedField === "phone" || formData.phone
                        ? "top-2 text-xs text-slate-400"
                        : "top-5 text-base text-slate-400"
                    }`}
                  >
                    ტელეფონის ნომერი *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("phone")}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full pt-7 pb-3 px-5 bg-slate-50 border-2 outline-none transition-all duration-300 min-h-[54px] text-[#0a1628] ${
                      focusedField === "phone"
                        ? "border-[#1d4ed8] bg-white"
                        : errors.phone
                          ? "border-red-400"
                          : "border-transparent hover:border-slate-200"
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1 ml-1">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  style={{ position: "absolute", left: "-9999px" }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="relative">
                  <label
                    htmlFor="message"
                    className={`absolute left-5 transition-all duration-300 pointer-events-none ${
                      focusedField === "message" || formData.message
                        ? "top-2 text-xs text-slate-400"
                        : "top-5 text-base text-slate-400"
                    }`}
                  >
                    გვიამბეთ თქვენი პროექტის შესახებ
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full pt-7 pb-3 px-5 bg-slate-50 border-2 outline-none transition-all duration-300 resize-none text-[#0a1628] ${
                      focusedField === "message"
                        ? "border-[#1d4ed8] bg-white"
                        : "border-transparent hover:border-slate-200"
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 px-8 text-base transition-all duration-300 flex items-center justify-center gap-3 min-h-[54px] font-semibold tracking-wide ${
                    isSubmitting
                      ? "bg-[#0f2040] text-white cursor-not-allowed"
                      : "bg-[#1d4ed8] text-white hover:bg-[#2563eb] hover:shadow-lg hover:shadow-[#1d4ed8]/20 hover:-translate-y-px active:translate-y-0"
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      იგზავნება...
                    </>
                  ) : (
                    <>
                      შეტყობინების გაგზავნა
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>

                <p className="text-xs text-slate-400 text-center">
                  ფორმის გაგზავნით ეთანხმებით ჩვენს კონფიდენციალურობის
                  პოლიტიკას.
                </p>
              </form>
            </div>
          </motion.div>

          {/* Contact info */}
          <motion.div
            variants={fadeUpVariants}
            className="lg:col-span-2 flex flex-col gap-5 order-2 lg:order-1"
          >
            <div className="bg-[#0a1628] p-6 lg:p-8 flex-1">
              <h3 className="text-xl text-white mb-8 font-bold">
                საკონტაქტო ინფორმაცია
              </h3>

              <div className="space-y-6">
                <a
                  href="tel:+995598217555"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 bg-[#1d4ed8]/15 flex items-center justify-center flex-shrink-0 group-hover:bg-[#1d4ed8] transition-colors duration-300">
                    <Phone className="w-5 h-5 text-[#60a5fa] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <p className="text-sm text-white/35 mb-1">ტელეფონი</p>
                    <p className="font-mono text-lg text-white font-semibold group-hover:text-[#60a5fa] transition-colors">
                      598 21 75 55
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:info@gconstruction.ge"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 bg-[#1d4ed8]/15 flex items-center justify-center flex-shrink-0 group-hover:bg-[#1d4ed8] transition-colors duration-300">
                    <Mail className="w-5 h-5 text-[#60a5fa] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <p className="text-sm text-white/35 mb-1">ელ. ფოსტა</p>
                    <p className="text-base text-white font-semibold group-hover:text-[#60a5fa] transition-colors break-all">
                      info@gconstruction.ge
                    </p>
                  </div>
                </a>

                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 bg-[#1d4ed8]/15 flex items-center justify-center flex-shrink-0 group-hover:bg-[#1877F2] transition-colors duration-300">
                    <Facebook className="w-5 h-5 text-[#60a5fa] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <p className="text-sm text-white/35 mb-1">Facebook</p>
                    <p className="text-lg text-white font-semibold group-hover:text-[#60a5fa] transition-colors">
                      G-Construction
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#1d4ed8]/15 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-[#60a5fa]" />
                  </div>
                  <div>
                    <p className="text-sm text-white/35 mb-1">მდებარეობა</p>
                    <p className="text-lg text-white font-semibold">
                      თბილისი, საქართველო
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#0f2040] p-6 lg:p-8 border-l-4 border-[#1d4ed8]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-2 h-2 rounded-full bg-[#3b82f6] animate-pulse" />
                <p className="text-xs uppercase tracking-widest text-white/40">
                  სამუშაო საათები
                </p>
              </div>
              <p className="text-white font-semibold text-lg mb-1">ორშ - პარ</p>
              <p className="text-[#3b82f6] font-mono text-3xl font-bold">
                9:00 - 18:00
              </p>
              <div className="mt-4 pt-4 border-t border-white/8">
                <p className="text-white/25 text-sm">
                  შაბათ-კვირა: კონსულტაცია Facebook Messenger-ით
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
