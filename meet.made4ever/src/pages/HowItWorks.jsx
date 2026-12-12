import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, ShieldCheck, Users, Video, CalendarDays, IndianRupee } from "lucide-react";
import {
  JOURNEY_STEPS,
  WEBINAR_FORMAT_STATS,
  WHY_CHOOSE,
  SOLUTION_DATA,
} from "../data/siteContent";
import CurtainReveal from "../components/CurtainReveal";
import MagneticButton from "../components/MagneticButton";

export default function HowItWorks() {
  return (
    <div>
      {/* Page Hero */}
      <section className="pattern-mandala border-b border-[var(--border-subtle)] bg-[var(--bg-soft)]/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block rounded-full bg-white px-4 py-1 text-xs font-bold tracking-widest uppercase text-[var(--color-primary)] border border-[var(--border-subtle)]">
            How Meet.Made4Ever Works
          </span>
          <CurtainReveal direction="left">
            <h1 className="mt-4 text-4xl sm:text-6xl font-bold text-[var(--text-heading)]">
              Your Matchmaking Journey in 5 Simple Steps
            </h1>
          </CurtainReveal>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-[var(--text-body)]">
            Instead of arranging physical meetings first, families connect online
            through organized webinars, shortlist mutually interested matches,
            and meet in person with confidence.
          </p>
        </div>
      </section>

      {/* 5 Steps Detailed */}
      <section className="py-16 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
          {JOURNEY_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-6 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-white p-7 shadow-[var(--shadow-card)]"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[var(--bg-soft)] font-display text-3xl font-bold text-[var(--color-primary)]">
                0{idx + 1}
              </div>
              <div className="flex-1">
                <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-secondary)]">
                  {item.step}
                </span>
                <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[var(--text-heading)]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--text-body)]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Webinar Format */}
      <section className="py-16 bg-[var(--bg-warm)] border-y border-[var(--border-subtle)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-heading)]">
              Structured Webinar Format
            </h2>
            <p className="mt-2 text-[var(--text-body)]">
              Designed for balanced, respectful, and productive family conversations.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WEBINAR_FORMAT_STATS.map((stat, idx) => {
              const Icon = [Users, IndianRupee, Video, CalendarDays][idx % 4];
              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 text-center shadow-sm"
                >
                  <Icon className="mx-auto h-7 w-7 text-[var(--color-primary)] mb-3" />
                  <div className="font-display text-4xl font-bold text-[var(--color-primary)]">
                    {stat.value}
                  </div>
                  <h3 className="mt-1 text-xl font-bold text-[var(--text-heading)]">
                    {stat.label}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[var(--text-muted)]">
                    {stat.subtext}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Solution & Target */}
      <section className="py-16 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <CurtainReveal direction="split" className="rounded-3xl bg-white p-3 border border-[var(--border-subtle)] shadow-[var(--shadow-elevated)]">
            <div className="overflow-hidden rounded-2xl">
              <motion.img
                src={SOLUTION_DATA.image}
                alt="Online matchmaking webinar"
                initial={{ scale: 1.08 }}
                whileInView={{ scale: 1 }}
                whileHover={{ scale: 1.06 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="h-80 sm:h-96 w-full object-cover"
              />
            </div>
          </CurtainReveal>
          <div className="space-y-5">
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-heading)]">
              Why Families Prefer Webinar-First Matchmaking
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {WHY_CHOOSE.map((w) => (
                <div
                  key={w.title}
                  className="rounded-xl border border-[var(--border-subtle)] bg-white p-4"
                >
                  <div className="flex items-center gap-2 font-semibold text-[var(--text-heading)]">
                    <ShieldCheck className="h-4 w-4 text-[var(--color-primary)]" />
                    <span>{w.title}</span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-body)]">
                    {w.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-xl bg-[var(--bg-soft)] p-4 text-xs text-[var(--text-body)] flex items-start gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
              <span>{SOLUTION_DATA.targetNote}</span>
            </div>
            <MagneticButton to="/signup">
              User Signup <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
