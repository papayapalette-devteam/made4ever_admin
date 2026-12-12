import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { VISION_POINTS, SOLUTION_DATA, PROBLEMS } from "../data/siteContent";
import CurtainReveal from "../components/CurtainReveal";
import MagneticButton from "../components/MagneticButton";

export default function AboutVision() {
  return (
    <div>
      <section className="pattern-mandala border-b border-[var(--border-subtle)] bg-[var(--bg-soft)]/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block rounded-full bg-white px-4 py-1 text-xs font-bold tracking-widest uppercase text-[var(--color-primary)] border border-[var(--border-subtle)]">
            Our Vision
          </span>
          <CurtainReveal direction="left">
            <h1 className="mt-4 text-4xl sm:text-6xl font-bold text-[var(--text-heading)]">
              From Traditional Matchmaking to Digital Family Connections
            </h1>
          </CurtainReveal>
          <p className="mx-auto mt-4 max-w-3xl text-base sm:text-lg text-[var(--text-body)]">
            For generations, Indian marriages have been built through family
            networks, relatives, friends, and trusted community connections. We
            believe technology should strengthen this traditional system, not
            replace its values.
          </p>
        </div>
      </section>

      {/* Ecosystem Section */}
      <section className="py-16 bg-[var(--bg-page)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-heading)]">
              Building a New Matchmaking Ecosystem
            </h2>
            <p className="text-base leading-relaxed text-[var(--text-body)]">
              Meet.Made4Ever is creating a structured digital matchmaking
              ecosystem where families, individuals, and matchmaking
              professionals can connect through a common platform.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {VISION_POINTS.map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-white p-4 shadow-sm"
                >
                  <CheckCircle2 className="h-5 w-5 text-[var(--color-primary)] shrink-0" />
                  <span className="text-sm font-semibold text-[var(--text-heading)]">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-[var(--bg-warm)] p-5 border border-[var(--border-subtle)]">
              <p className="font-display text-2xl italic font-semibold text-[var(--color-primary)]">
                Our mission is simple: Make finding the right life partner
                easier, smarter, and more meaningful.
              </p>
            </div>

            <MagneticButton to="/signup">
              User Signup <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <CurtainReveal
              direction="split"
              className="rounded-[2rem] border border-[var(--border-subtle)] bg-white p-3 shadow-[var(--shadow-elevated)]"
            >
              <div className="overflow-hidden rounded-[1.5rem]">
                <motion.img
                  src="/images/traditional-modern.jpg"
                  alt="Traditional values with modern digital connections"
                  initial={{ scale: 1.08 }}
                  whileInView={{ scale: 1 }}
                  whileHover={{ scale: 1.06 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="h-80 sm:h-96 w-full object-cover"
                />
              </div>
            </CurtainReveal>

            <div className="rounded-2xl border border-[var(--border-strong)] bg-white p-6 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-4">
                <span className="font-display text-4xl font-bold text-[var(--color-primary)]">
                  {SOLUTION_DATA.targetStat}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-[var(--text-heading)]">
                    {SOLUTION_DATA.targetTitle}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    {SOLUTION_DATA.targetNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Change Was Needed */}
      <section className="py-16 bg-[var(--bg-warm)] border-t border-[var(--border-subtle)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-[var(--text-heading)] mb-10">
            Solving Real Challenges Faced by Indian Families
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROBLEMS.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6"
              >
                <h3 className="text-xl font-bold text-[var(--text-heading)]">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-body)]">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
