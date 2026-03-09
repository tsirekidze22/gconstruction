"use client";

import { useState, useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useInView } from "framer-motion";

const easing: [number, number, number, number] = [0.25, 0.1, 0.25, 1.0];

interface Project {
  id: number;
  title: string;
  location: string;
  category: string;
  coverImage: string;
  images: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: "საცხოვრებელი კომპლექსი",
    location: "ვაკე, თბილისი",
    category: "მშენებლობა",
    coverImage: "/assets/images/living-1.jpg",
    images: [
      "/assets/images/living-1.jpg",
      "/assets/images/living-2.jpg",
      "/assets/images/living-3.jpg",
    ],
  },
  {
    id: 2,
    title: "კომერციული სივრცე",
    location: "საბურთალო, თბილისი",
    category: "კომერციული",
    coverImage: "/assets/images/kitchen-1.jpg",
    images: [
      "/assets/images/kitchen-1.jpg",
      "/assets/images/kitchen-new-2.jpg",
      "/assets/images/kitchen-new-3.jpg",
    ],
  },
  {
    id: 3,
    title: "კერძო სახლი",
    location: "დიღომი, თბილისი",
    category: "საცხოვრებელი",
    coverImage: "/assets/images/bedroom-1.jpg",
    images: [
      "/assets/images/bedroom-1.jpg",
      "/assets/images/bedroom-1.jpg",
      "/assets/images/bedroom-1.jpg",
    ],
  },
  {
    id: 4,
    title: "ოფისის ინტერიერი",
    location: "ვერა, თბილისი",
    category: "ინტერიერი",
    coverImage: "/assets/images/salon-1.jpg",
    images: [
      "/assets/images/salon-1.jpg",
      "/assets/images/office-1.jpeg",
      "/assets/images/office-2.jpeg",
    ],
  },
  {
    id: 5,
    title: "ბინის სრული რემონტი",
    location: "მთაწმინდა, თბილისი",
    category: "რემონტი",
    coverImage: "/assets/images/dining-1.jpg",
    images: [
      "/assets/images/dining-1.jpg",
      "/assets/images/dinning-1.jpg",
      "/assets/images/dinning-1.jpg",
    ],
  },
  {
    id: 6,
    title: "ფასადის სარეაბილიტაციო",
    location: "ვაკე, თბილისი",
    category: "ფასადი",
    coverImage: "/assets/images/bathroom-1.jpg",
    images: [
      "/assets/images/bathroom-1.jpg",
      "/assets/images/bathroom-2.jpg",
      "/assets/images/bathroom-3.jpg",
    ],
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const openModal = (project: Project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = "unset";
  };

  const nextImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prev) =>
        prev === selectedProject.images.length - 1 ? 0 : prev + 1,
      );
    }
  };

  const prevImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? selectedProject.images.length - 1 : prev - 1,
      );
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedProject) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "ArrowRight") nextImage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject, currentImageIndex]);

  return (
    <>
      <section
        id="projects"
        className="py-24 lg:py-32 bg-[#f0f4f8] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
          {/* Header */}
          <div
            ref={ref}
            className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14"
          >
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease: easing }}
                className="flex items-center gap-4 mb-5"
              >
                <div className="w-10 h-[2px] bg-[#1d4ed8]" />
                <span className="text-[#1d4ed8] text-xs uppercase tracking-[0.28em] font-medium">
                  პორტფოლიო
                </span>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.0, delay: 0.1, ease: easing }}
                className="text-4xl lg:text-5xl xl:text-6xl text-[#0a1628] tracking-tight leading-[1.5] font-bold"
              >
                განხორციელებული
                <span className="block text-[#1d4ed8]">პროექტები</span>
              </motion.h2>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: easing }}
              className="text-slate-500 text-base max-w-sm lg:text-right lg:mb-2"
            >
              ყოველი ობიექტი - ხარისხის, სიზუსტისა და ვადების დაცვის
              დამადასტურებელი.
            </motion.p>
          </div>

          {/* Magazine grid layout */}
          <div className="flex flex-col gap-3">
            {/* Top row: featured (left) + 2 stacked (right) */}
            <div className="grid md:grid-cols-2 gap-3">
              {/* Featured large */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1, ease: easing }}
                className="md:row-span-2"
              >
                <ProjectCard
                  project={projects[0]}
                  className="h-[320px] md:h-full min-h-[400px]"
                  onClick={() => openModal(projects[0])}
                  featured
                />
              </motion.div>

              {/* Right column - stacked */}
              <div className="flex flex-col gap-3">
                {projects.slice(1, 3).map((project, i) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                      duration: 0.7,
                      delay: 0.15 + i * 0.08,
                      ease: easing,
                    }}
                  >
                    <ProjectCard
                      project={project}
                      className="h-[220px]"
                      onClick={() => openModal(project)}
                    />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Bottom 3 equal */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {projects.slice(3).map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.7,
                    delay: 0.25 + i * 0.08,
                    ease: easing,
                  }}
                >
                  <ProjectCard
                    project={project}
                    className="h-[240px] md:h-[260px]"
                    onClick={() => openModal(project)}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 bg-black/97 backdrop-blur-sm"
          onClick={closeModal}
        >
          {/* Top bar */}
          <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-b from-black/70 to-transparent p-5 md:p-8 pointer-events-none">
            <div className="max-w-7xl mx-auto flex justify-between items-start">
              <div className="pointer-events-auto">
                <p className="text-[#60a5fa] text-[11px] uppercase tracking-widest mb-1 font-semibold">
                  {selectedProject.category}
                </p>
                <p className="text-white font-semibold text-lg">
                  {selectedProject.title}
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  closeModal();
                }}
                className="pointer-events-auto text-white/50 hover:text-white transition-colors p-2 hover:bg-white/8"
              >
                <X className="w-7 h-7" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Image area */}
          <div
            className="absolute inset-0 flex items-center justify-center px-4 md:px-16"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full max-w-6xl h-[100vh]">
              <div className="relative w-full h-full">
                {selectedProject.images.map((image, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: index === currentImageIndex ? 1 : 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0"
                    style={{
                      pointerEvents:
                        index === currentImageIndex ? "auto" : "none",
                    }}
                  >
                    <img
                      src={image}
                      className="w-full h-full object-contain"
                      alt={`${selectedProject.title} - ${index + 1}`}
                    />
                  </motion.div>
                ))}
              </div>

              {selectedProject.images.length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      prevImage();
                    }}
                    className="absolute left-0 md:-left-14 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-all duration-300 p-3 hover:bg-white/6"
                  >
                    <ChevronLeft
                      className="w-8 h-8 md:w-10 md:h-10"
                      strokeWidth={1}
                    />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      nextImage();
                    }}
                    className="absolute right-0 md:-right-14 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-all duration-300 p-3 hover:bg-white/6"
                  >
                    <ChevronRight
                      className="w-8 h-8 md:w-10 md:h-10"
                      strokeWidth={1}
                    />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Bottom */}
          <div
            className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/70 to-transparent p-5 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-w-7xl mx-auto">
              <div className="text-center text-white/40 text-sm mb-4 font-mono tracking-widest">
                {String(currentImageIndex + 1).padStart(2, "0")} /{" "}
                {String(selectedProject.images.length).padStart(2, "0")}
              </div>
              {selectedProject.images.length > 1 && (
                <div className="flex justify-center gap-2 md:gap-3 overflow-x-auto pb-1">
                  {selectedProject.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentImageIndex(index);
                      }}
                      className={`relative flex-shrink-0 w-14 h-14 md:w-[72px] md:h-[72px] overflow-hidden transition-all duration-300 ${
                        index === currentImageIndex
                          ? "ring-2 ring-[#3b82f6] scale-105 opacity-100"
                          : "opacity-30 hover:opacity-60"
                      }`}
                    >
                      <img
                        src={image}
                        className="w-full h-full object-cover"
                        alt=""
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}

function ProjectCard({
  project,
  className,
  onClick,
  featured = false,
}: {
  project: Project;
  className?: string;
  onClick: () => void;
  featured?: boolean;
}) {
  return (
    <div
      onClick={onClick}
      className={`group cursor-pointer relative overflow-hidden w-full ${className}`}
    >
      <img
        src={project.coverImage}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/85 via-[#0a1628]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />

      {/* Category badge */}
      <div className="absolute top-4 left-4">
        <span className="inline-block bg-[#1d4ed8] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5">
          {project.category}
        </span>
      </div>

      {/* View icon */}
      <div className="absolute top-4 right-4 w-9 h-9 bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:bg-[#1d4ed8] group-hover:border-[#1d4ed8]">
        <svg
          className="w-4 h-4 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-5">
        <h3
          className={`text-white font-semibold leading-tight mb-1.5 tracking-tight ${featured ? "text-xl lg:text-2xl" : "text-base lg:text-lg"}`}
        >
          {project.title}
        </h3>
        <p className="text-white/55 text-sm flex items-center gap-1.5">
          <svg
            className="w-3 h-3 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          {project.location}
        </p>
      </div>
    </div>
  );
}
