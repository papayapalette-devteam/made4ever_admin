import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, ArrowRight, Sparkles } from "lucide-react";
import { WEBINAR_CATEGORIES } from "../data/siteContent";
import CurtainReveal from "../components/CurtainReveal";
import WebinarSlider from "../components/WebinarSlider";
import MagneticButton from "../components/MagneticButton";

const FILTERS = [
  { key: "all", label: "All 12 Categories" },
  { key: "community", label: "Community Focused" },
  { key: "premium", label: "Elite & Professionals" },
  { key: "inclusive", label: "1-to-1 & Special Editions" },
];

export default function Webinars() {
  const [filter, setFilter] = useState("all");

  const filtered = WEBINAR_CATEGORIES.filter((cat) => {
    if (filter === "all") return true;
    if (filter === "community") return [4, 5, 6, 7].includes(cat.id);
    if (filter === "premium") return [1, 2, 3].includes(cat.id);
    if (filter === "inclusive") return [8, 9, 10, 11, 12].includes(cat.id);
    return true;
  });

  return (
    <div>
      <section className="pattern-mandala border-b border-[var(--border-subtle)] bg-[var(--bg-soft)]/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block rounded-full bg-white px-4 py-1 text-xs font-bold tracking-widest uppercase text-[var(--color-primary)] border border-[var(--border-subtle)]">
            Webinar Categories
          </span>
          <CurtainReveal direction="left">
            <h1 className="mt-4 text-4xl sm:text-6xl font-bold text-[var(--text-heading)]">
              The Right Community. The Right People.
            </h1>
          </CurtainReveal>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-[var(--text-body)]">
            Every family has unique preferences and expectations. Explore our
            curated group webinars and private 1-to-1 family matchmaking
            webinars, and sign up free to get started.
          </p>
        </div>
      </section>

      {/* Featured Slider */}
      <section className="py-14 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <WebinarSlider />
        </div>
      </section>

      {/* Filterable Grid */}
      <section className="py-14 bg-[var(--bg-warm)] border-t border-[var(--border-subtle)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <h2 className="text-3xl font-bold text-[var(--text-heading)]">
              Browse All Webinar Sessions
            </h2>
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    filter === f.key
                      ? "bg-[var(--color-primary)] text-white shadow-sm"
                      : "bg-white text-[var(--text-body)] border border-[var(--border-subtle)] hover:border-[var(--color-primary)]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((cat, idx) => (
              <motion.div
                key={cat.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                whileHover={{ y: -6 }}
                className="flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white shadow-[var(--shadow-card)]"
              >
                <div>
                  <div className="relative h-52 overflow-hidden bg-[var(--bg-soft)]">
                    <motion.img
                      src={cat.image}
                      alt={cat.title}
                      initial={{ scale: 1.06 }}
                      whileInView={{ scale: 1 }}
                      whileHover={{ scale: 1.08 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[var(--color-primary)] shadow">
                      <Sparkles className="h-3 w-3 text-[var(--color-secondary)]" />
                      {cat.tag}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--color-secondary)]">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{cat.schedule}</span>
                    </div>
                    <h3 className="mt-2 text-2xl font-bold text-[var(--text-heading)]">
                      {cat.id}. {cat.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-body)]">
                      {cat.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <MagneticButton
                    to={`/signup?category=${encodeURIComponent(cat.title)}`}
                    variant="outline"
                    className="w-full"
                  >
                    Free User Signup
                    <ArrowRight className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
