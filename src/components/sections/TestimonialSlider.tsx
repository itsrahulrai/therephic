"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, ExternalLink, BadgeCheck } from "lucide-react";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { testimonials } from "@/lib/data/testimonials";
import { clinicInfo } from "@/lib/data/clinic";

function GoogleIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const goNext = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const goPrev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const visibleIndices = [
    current,
    (current + 1) % testimonials.length,
    (current + 2) % testimonials.length,
  ];

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 48 : -48, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -48 : 48, opacity: 0 }),
  };

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-white via-surface/50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-white text-gray-700 ring-1 ring-gray-200 shadow-2xs mb-4">
              <GoogleIcon className="h-3.5 w-3.5" />
              Google Reviews
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
              What Our Patients Say
            </h2>
            <p className="mt-3 text-base sm:text-lg text-gray-600">
              Real recovery stories from patients treated at THEREPHIC
            </p>

            {/* Crisp Google Rating Summary Pill */}
            <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3.5 bg-white ring-1 ring-gray-200/80 rounded-2xl px-5 py-2.5 shadow-xs">
              <div className="flex items-center gap-2">
                <GoogleIcon className="h-5 w-5" />
                <span className="text-xl font-bold tracking-tight text-gray-900">
                  5.0
                </span>
              </div>
              <div className="h-4 w-px bg-gray-200" aria-hidden="true" />
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 text-amber-400 fill-amber-400"
                  />
                ))}
              </div>
              <div className="h-4 w-px bg-gray-200 hidden sm:block" aria-hidden="true" />
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                <BadgeCheck className="h-3.5 w-3.5" />
                Verified Clinic Reviews
              </span>
            </div>
          </div>
        </ScrollReveal>

        <div className="relative px-2 sm:px-6">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch"
            >
              {visibleIndices.map((idx, pos) => {
                const item = testimonials[idx];
                return (
                  <article
                    key={`${item.id}-${pos}`}
                    className={`bg-white rounded-2xl p-6 ring-1 ring-gray-200/75 shadow-[0_2px_10px_-3px_rgba(15,23,42,0.06)] hover:shadow-[0_10px_24px_-6px_rgba(15,23,42,0.1)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between ${
                      pos > 0 ? "hidden md:flex" : "flex"
                    }`}
                  >
                    <div>
                      {/* Card Header */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/15 to-primary/5 ring-1 ring-primary/15 text-primary font-bold text-xs tracking-wide flex items-center justify-center flex-shrink-0">
                            {getInitials(item.name)}
                          </div>
                          <h3 className="font-semibold text-gray-900 text-sm leading-snug">
                            {item.name}
                          </h3>
                        </div>
                        <span
                          className="w-7 h-7 rounded-full bg-gray-50 ring-1 ring-gray-200/70 flex items-center justify-center flex-shrink-0"
                          title="Google Review"
                        >
                          <GoogleIcon className="h-3.5 w-3.5" />
                        </span>
                      </div>

                      {/* Star Rating */}
                      <div className="flex items-center gap-0.5 mt-4 mb-3">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3.5 w-3.5 ${
                              i < item.rating
                                ? "text-amber-400 fill-amber-400"
                                : "text-gray-200 fill-gray-200"
                            }`}
                          />
                        ))}
                      </div>

                      {/* Review Copy */}
                      <p className="text-gray-700 text-sm leading-relaxed">
                        &ldquo;{item.content}&rdquo;
                      </p>
                    </div>

                    {/* Card Footer */}
                    <div className="mt-5 pt-3.5 border-t border-gray-100 flex items-center justify-between gap-2">
                      {item.service ? (
                        <span className="inline-flex px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-primary/5 text-primary">
                          {item.service}
                        </span>
                      ) : (
                        <span />
                      )}
                      <span className="inline-flex items-center gap-1 text-[11px] text-gray-400 font-medium">
                        <BadgeCheck className="h-3.5 w-3.5 text-blue-500" />
                        Google
                      </span>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>

          <button
            onClick={goPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 sm:-translate-x-2 w-9 h-9 rounded-full bg-white/95 backdrop-blur-xs shadow-sm ring-1 ring-gray-200 flex items-center justify-center text-gray-700 hover:text-primary hover:ring-primary/30 transition-all z-10"
            aria-label="Previous review"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={goNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 sm:translate-x-2 w-9 h-9 rounded-full bg-white/95 backdrop-blur-xs shadow-sm ring-1 ring-gray-200 flex items-center justify-center text-gray-700 hover:text-primary hover:ring-primary/30 transition-all z-10"
            aria-label="Next review"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Minimal Progress Dots */}
        <div className="flex justify-center gap-1.5 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === current
                  ? "w-7 bg-primary"
                  : "w-1.5 bg-gray-300 hover:bg-gray-400"
              }`}
              aria-label={`Go to review ${index + 1}`}
            />
          ))}
        </div>

        {/* Crisp Action Buttons */}
        {clinicInfo.googleReviewsUrl && (
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={clinicInfo.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors shadow-xs"
            >
              <GoogleIcon className="h-4 w-4 bg-white rounded-full p-0.5" />
              Read All Google Reviews
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={clinicInfo.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-gray-800 text-sm font-semibold ring-1 ring-gray-200 hover:ring-primary/40 hover:text-primary transition-all shadow-2xs"
            >
              Write a Review
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
