import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  Sparkles,
  Pause,
  Play,
} from "lucide-react";
import { WEBINAR_CATEGORIES } from "../data/siteContent";
import MagneticButton from "./MagneticButton";

export default function WebinarSlider() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);

  const total = WEBINAR_CATEGORIES.length;
  const isPaused = isHovered || manualPaused;

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % total);
    }, 3000);
    return () => clearInterval(timer);
  }, [index, total, isPaused]);

  const goTo = (nextIdx) => {
    setDirection(nextIdx > index ? 1 : -1);
    setIndex((nextIdx + total) % total);
  };

  const current = WEBINAR_CATEGORIES[index];
  const nextOne = WEBINAR_CATEGORIES[(index + 1) % total];
  const nextTwo = WEBINAR_CATEGORIES[(index + 2) % total];

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 120 : -120,
      opacity: 0,
      scale: 0.97,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir) => ({
      x: dir > 0 ? -120 : 120,
      opacity: 0,
      scale: 0.97,
    }),
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Featured Animated Slide */}
      <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-elevated)]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            {/* Image Side */}
            <div className="relative lg:col-span-6 h-72 sm:h-96 lg:h-[420px] overflow-hidden bg-[var(--bg-soft)]">
              <motion.img
                src={current.image}
                alt={current.title}
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/10" />
              <span className="absolute top-5 left-5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-1.5 text-xs font-semibold text-[var(--color-primary)] shadow-sm backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-[var(--color-secondary)]" />
                {current.tag}
              </span>
              <span className="absolute bottom-5 left-5 rounded-full bg-black/55 px-3.5 py-1 text-xs font-medium text-white backdrop-blur">
                Category {String(current.id).padStart(2, "0")} of {total}
              </span>
            </div>

            {/* Content Side */}
            <div className="lg:col-span-6 flex flex-col justify-between p-7 sm:p-10 bg-gradient-to-br from-[var(--bg-surface)] to-[var(--bg-soft)]/50">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-warm)] px-3.5 py-1 text-xs font-semibold text-[var(--color-primary)]">
                  <Calendar className="h-3.5 w-3.5" />
                  {current.schedule}
                </div>
                <h3 className="mt-4 text-3xl sm:text-4xl font-bold text-[var(--text-heading)] leading-tight">
                  {current.title}
                </h3>
                <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--text-body)]">
                  {current.description}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-white p-3">
                    <span className="block text-[var(--text-muted)]">Session Size</span>
                    <strong className="text-[var(--text-heading)]">50 Families (25+25)</strong>
                  </div>
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-white p-3">
                    <span className="block text-[var(--text-muted)]">Registration Fee</span>
                    <strong className="text-[var(--color-primary)]">₹1,500 / Family</strong>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <MagneticButton to={`/signup?category=${encodeURIComponent(current.title)}`}>
                  User Signup
                </MagneticButton>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={manualPaused ? "Resume auto slide" : "Pause auto slide"}
                    title={manualPaused ? "Play slider" : "Pause slider"}
                    onClick={() => setManualPaused((prev) => !prev)}
                    className={`inline-flex h-11 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition cursor-pointer ${
                      isPaused
                        ? "border-[var(--color-primary)] bg-[var(--bg-soft)] text-[var(--color-primary)]"
                        : "border-[var(--border-strong)] bg-white text-[var(--text-heading)] hover:bg-[var(--bg-soft)]"
                    }`}
                  >
                    {isPaused ? (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" />
                        <span>{isHovered && !manualPaused ? "Paused" : "Play"}</span>
                      </>
                    ) : (
                      <>
                        <Pause className="h-3.5 w-3.5" />
                        <span>Pause</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    aria-label="Previous webinar category"
                    onClick={() => goTo(index - 1)}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-white text-[var(--text-heading)] hover:bg-[var(--bg-soft)] transition cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next webinar category"
                    onClick={() => goTo(index + 1)}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-white text-[var(--text-heading)] hover:bg-[var(--bg-soft)] transition cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Upcoming Preview Strip + Dots */}
      <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 flex-wrap justify-center">
          {WEBINAR_CATEGORIES.map((cat, idx) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`Select ${cat.title}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === index
                  ? "w-8 bg-[var(--color-primary)]"
                  : "w-2.5 bg-[var(--border-strong)] hover:bg-[var(--color-secondary)]"
              }`}
            />
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3 text-xs text-[var(--text-muted)]">
          <span>Up next:</span>
          <button
            type="button"
            onClick={() => goTo((index + 1) % total)}
            className="rounded-full border border-[var(--border-subtle)] bg-white px-3 py-1 font-medium text-[var(--text-heading)] hover:border-[var(--color-primary)] transition cursor-pointer"
          >
            {nextOne.title}
          </button>
          <button
            type="button"
            onClick={() => goTo((index + 2) % total)}
            className="rounded-full border border-[var(--border-subtle)] bg-white px-3 py-1 font-medium text-[var(--text-heading)] hover:border-[var(--color-primary)] transition cursor-pointer"
          >
            {nextTwo.title}
          </button>
        </div>
      </div>
    </div>
  );
}
