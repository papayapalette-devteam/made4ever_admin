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
import { WEBINAR_CATEGORIES } from "../data/panelData";
import MagneticButton from "./MagneticButton";

export default function WebinarSlider({ onSelectCategory }) {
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

  const slideVariants = {
    enter: (dir) => ({ x: dir > 0 ? 100 : -100, opacity: 0, scale: 0.97 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (dir) => ({ x: dir > 0 ? -100 : 100, opacity: 0, scale: 0.97 }),
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-elevated)]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className="relative lg:col-span-5 h-64 lg:h-[340px] overflow-hidden bg-[var(--bg-soft)]">
              <motion.img
                src={current.image}
                alt={current.title}
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="h-full w-full object-cover"
              />
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1 text-xs font-semibold text-[var(--color-primary)] shadow">
                <Sparkles className="h-3.5 w-3.5 text-[var(--color-secondary)]" />
                {current.tag}
              </span>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8 bg-gradient-to-br from-white to-[var(--bg-soft)]/50">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-warm)] px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">
                  <Calendar className="h-3.5 w-3.5" />
                  {current.schedule}
                </div>
                <h3 className="mt-3 text-2xl sm:text-3xl font-bold text-[var(--text-heading)]">
                  {current.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[var(--text-body)] leading-relaxed">
                  {current.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                {onSelectCategory ? (
                  <MagneticButton onClick={() => onSelectCategory(current.title)}>
                    Select This Category
                  </MagneticButton>
                ) : (
                  <MagneticButton to="/complete-profile">
                    Update Preference
                  </MagneticButton>
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setManualPaused((p) => !p)}
                    className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold cursor-pointer ${
                      isPaused
                        ? "border-[var(--color-primary)] bg-[var(--bg-soft)] text-[var(--color-primary)]"
                        : "border-[var(--border-strong)] bg-white text-[var(--text-heading)]"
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
                    onClick={() => goTo(index - 1)}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-white hover:bg-[var(--bg-soft)] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(index + 1)}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-white hover:bg-[var(--bg-soft)] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
