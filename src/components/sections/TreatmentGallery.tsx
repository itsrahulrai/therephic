"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, ChevronLeft, ChevronRight } from "lucide-react";
import ScrollReveal from "@/components/motion/ScrollReveal";

type MediaType = "photo" | "video";
type FilterType = "all" | MediaType;

interface MediaItem {
  id: string;
  type: MediaType;
  src: string;
  title: string;
  tag: string;
}

const galleryItems: MediaItem[] = [
  {
    id: "v1",
    type: "video",
    src: "/cupping/img1.mp4",
    title: "Cupping session",
    tag: "Video",
  },
  {
    id: "p1",
    type: "photo",
    src: "/cupping/im3.jpeg",
    title: "Dry cupping on upper back",
    tag: "Photo",
  },
  {
    id: "p2",
    type: "photo",
    src: "/cupping/img4.jpeg",
    title: "Cupping therapy setup",
    tag: "Photo",
  },
  {
    id: "v2",
    type: "video",
    src: "/cupping/img2.mp4",
    title: "Physiotherapy treatment",
    tag: "Video",
  },
  {
    id: "p3",
    type: "photo",
    src: "/cupping/img5.jpeg",
    title: "Back & shoulder cupping",
    tag: "Photo",
  },
  {
    id: "p4",
    type: "photo",
    src: "/cupping/img7.jpeg",
    title: "Clinic treatment session",
    tag: "Photo",
  },
];

export default function TreatmentGallery() {
  const [filter, setFilter] = useState<FilterType>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredItems =
    filter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.type === filter);

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev !== null ? (prev + 1) % filteredItems.length : null
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev !== null
            ? (prev - 1 + filteredItems.length) % filteredItems.length
            : null
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, filteredItems.length]);

  const photoCount = galleryItems.filter((i) => i.type === "photo").length;
  const videoCount = galleryItems.filter((i) => i.type === "video").length;

  return (
    <section className="relative py-12 lg:py-14 bg-gradient-to-b from-slate-950 via-[#071d2b] to-slate-950 overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(56, 189, 248, 0.18), transparent 60%)",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-8 px-2">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-[11px] font-semibold tracking-widest uppercase bg-white/10 text-sky-300 ring-1 ring-white/15 mb-3">
              Clinic Gallery
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              Inside{" "}
              <span className="font-[var(--font-montserrat)] italic text-sky-400">
                THEREPHIC
              </span>{" "}
              Clinic
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-300 max-w-lg mx-auto">
              Cupping therapy &amp; hands-on physiotherapy sessions in Shakarpur.
            </p>

            {/* Clean Centered Filter Tabs */}
            <div className="mt-5 inline-flex items-center gap-2">
              {(
                [
                  { id: "all", label: `All (${galleryItems.length})` },
                  { id: "photo", label: `Photos (${photoCount})` },
                  { id: "video", label: `Videos (${videoCount})` },
                ] as const
              ).map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setFilter(tab.id);
                      setActiveIndex(null);
                    }}
                    className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                      isActive
                        ? "bg-white text-slate-950 shadow-sm"
                        : "bg-white/10 text-slate-200 ring-1 ring-white/15 hover:bg-white/20 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {filteredItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setActiveIndex(idx)}
              className="group bg-white rounded-2xl p-2.5 ring-1 ring-white/20 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)] hover:shadow-[0_20px_40px_-8px_rgba(56,189,248,0.22)] hover:-translate-y-1 transition-all duration-200 text-left focus:outline-none focus:ring-2 focus:ring-sky-400"
            >
              {/* Clean Unobstructed Media Frame */}
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100">
                {item.type === "photo" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                ) : (
                  <>
                    <video
                      src={item.src}
                      preload="metadata"
                      muted
                      playsInline
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-white/95 shadow-md ring-1 ring-black/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-200">
                        <Play className="h-5 w-5 fill-primary ml-0.5" />
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Crisp Caption Strip Below Frame */}
              <div className="px-2 pt-3 pb-1.5 flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold tracking-tight text-gray-900 truncate">
                  {item.title}
                </h3>
                <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-primary/5 text-primary flex-shrink-0">
                  {item.tag}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
              aria-label="Close preview"
            >
              <X className="h-5 w-5" />
            </button>

            {filteredItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex(
                      (activeIndex - 1 + filteredItems.length) %
                        filteredItems.length
                    );
                  }}
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
                  aria-label="Previous item"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex((activeIndex + 1) % filteredItems.length);
                  }}
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
                  aria-label="Next item"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center"
            >
              {activeItem.type === "photo" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={activeItem.src}
                  alt={activeItem.title}
                  className="max-h-[78vh] w-auto rounded-2xl object-contain shadow-2xl"
                />
              ) : (
                <video
                  key={activeItem.src}
                  src={activeItem.src}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[78vh] w-full rounded-2xl bg-black shadow-2xl"
                />
              )}
              <div className="mt-3 flex items-center gap-2">
                <span className="text-sm font-semibold text-white">
                  {activeItem.title}
                </span>
                <span className="text-xs font-medium text-white/70">
                  · {activeItem.tag}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
